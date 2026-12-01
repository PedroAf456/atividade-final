import React, { createContext, useContext, useMemo, useState, ReactNode } from 'react';

export type Produto = {
  id: string;
  nome: string;
  categoria: string;
  quantidade: number;
  preco: number;
};
export type MotivoSaida = 'Venda' | 'Avarias' | 'Uso Interno';
type EstoqueContextData = {
  produtos: Produto[];
  cadastrarProduto: (produto: Omit<Produto, 'id'>) => void;
  registrarSaida: (id: string, quantidade: number, motivo: MotivoSaida) => { sucesso: boolean; mensagem: string };
  adicionarEstoque: (id: string, quantidade: number) => { sucesso: boolean; mensagem: string };
};
const EstoqueContext = createContext<EstoqueContextData | undefined>(undefined);
export function EstoqueProvider({ children }: { children: ReactNode }) {
  const [produtos, setProdutos] = useState<Produto[]>([
    { id: '1', nome: 'Teclado sem fio', categoria: 'Acessórios', quantidade: 24, preco: 89.9 },
    { id: '2', nome: 'Mouse óptico', categoria: 'Acessórios', quantidade: 3, preco: 39.9 },
    { id: '3', nome: 'Monitor 24 polegadas', categoria: 'Monitores', quantidade: 12, preco: 699.9 },
    { id: '4', nome: 'Cabo HDMI', categoria: 'Cabos', quantidade: 2, preco: 19.9 },
    { id: '5', nome: 'Headset USB', categoria: 'Áudio', quantidade: 8, preco: 129.9 },
  ]);
  const cadastrarProduto = (produto: Omit<Produto, 'id'>) => {
    setProdutos(atual => [...atual, { ...produto, id: `${Date.now()}-${Math.random()}` }]);
  };
  const adicionarEstoque = (id: string, quantidade: number) => {
    const produto = produtos.find(item => item.id === id);
    if (!produto) return { sucesso: false, mensagem: 'Produto não encontrado.' };
    if (!Number.isInteger(quantidade) || quantidade <= 0) return { sucesso: false, mensagem: 'Informe uma quantidade inteira maior que zero.' };
    setProdutos(atual => atual.map(item => item.id === id ? { ...item, quantidade: item.quantidade + quantidade } : item));
    return { sucesso: true, mensagem: `${quantidade} unidade(s) adicionada(s) ao estoque.` };
  };
  const registrarSaida = (id: string, quantidade: number, motivo: MotivoSaida) => {
    const produto = produtos.find(item => item.id === id);
    if (!produto) return { sucesso: false, mensagem: 'Selecione um produto.' };
    if (!Number.isInteger(quantidade) || quantidade <= 0) return { sucesso: false, mensagem: 'Informe uma quantidade válida.' };
    if (quantidade > produto.quantidade) return { sucesso: false, mensagem: 'Quantidade maior que o saldo disponível.' };
    setProdutos(atual => atual.map(item => item.id === id ? { ...item, quantidade: item.quantidade - quantidade } : item));
    return { sucesso: true, mensagem: `Saída de ${quantidade} unidade(s) registrada: ${motivo}.` };
  };
  const value = useMemo(() => ({ produtos, cadastrarProduto, registrarSaida, adicionarEstoque }), [produtos]);
  return <EstoqueContext.Provider value={value}>{children}</EstoqueContext.Provider>;
}
export function useEstoque() {
  const context = useContext(EstoqueContext);
  if (!context) throw new Error('useEstoque deve ser usado dentro de EstoqueProvider');
  return context;
}
