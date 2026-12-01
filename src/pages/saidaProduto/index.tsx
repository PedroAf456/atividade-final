import React, { useMemo, useState } from 'react';
import { Alert, Modal, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { styles } from './styles';
import { MotivoSaida, useEstoque } from '../../context/EstoqueContext';
const motivos: MotivoSaida[] = ['Venda', 'Avarias', 'Uso Interno'];
export default function SaidaProduto() {
  const { produtos, registrarSaida } = useEstoque();
  const [busca, setBusca] = useState('');
  const [produtoId, setProdutoId] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [motivo, setMotivo] = useState<MotivoSaida | ''>('');
  const [modal, setModal] = useState(false);
  const filtrados = useMemo(() => produtos.filter(p => p.nome.toLowerCase().includes(busca.toLowerCase())), [produtos, busca]);
  const selecionado = produtos.find(p => p.id === produtoId);
  const quantidadeInvalida = !!selecionado && quantidade.trim() !== '' && Number(quantidade) > selecionado.quantidade;
  function salvar() {
    if (quantidadeInvalida) return Alert.alert('Estoque insuficiente', `Disponível: ${selecionado?.quantidade} unidade(s). Reduza a quantidade da retirada.`);
    if (!produtoId || !motivo || !quantidade.trim()) return Alert.alert('Atenção', 'Selecione o produto, o motivo e informe a quantidade.');
    const resultado = registrarSaida(produtoId, Number(quantidade), motivo);
    Alert.alert(resultado.sucesso ? 'Saída registrada' : 'Não foi possível registrar', resultado.mensagem);
    if (resultado.sucesso) { setQuantidade(''); setBusca(''); setProdutoId(''); setMotivo(''); }
  }
  return <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
    <View style={styles.intro}><View style={styles.iconBox}><MaterialCommunityIcons name="package-variant-minus" size={27} color="#C16A2B" /></View><Text style={styles.heading}>Saída de produto</Text><Text style={styles.subtitle}>Registre a retirada de itens do estoque.</Text></View>
    <View style={styles.card}>
      <View style={styles.fieldGroup}><Text style={styles.label}>PESQUISAR PRODUTO</Text><TextInput style={styles.input} value={busca} onChangeText={value => { setBusca(value); setProdutoId(''); }} placeholder="Digite o nome do produto" placeholderTextColor="#9299A5" /></View>
      <View style={styles.fieldGroup}><Text style={styles.label}>PRODUTO</Text><TouchableOpacity style={styles.select} onPress={() => setModal(true)}><Text style={[styles.selectText, selecionado && { color: '#27352C' }]}>{selecionado ? selecionado.nome : 'Selecione um produto'}</Text><MaterialCommunityIcons name="chevron-down" size={23} color="#68746C" /></TouchableOpacity>{selecionado && <Text style={styles.helper}>Disponível: {selecionado.quantidade} unidade(s)</Text>}</View>
      <View style={styles.fieldGroup}><Text style={styles.label}>QUANTIDADE DE SAÍDA</Text><TextInput style={styles.input} value={quantidade} onChangeText={setQuantidade} placeholder="Ex.: 2" placeholderTextColor="#9299A5" keyboardType="number-pad" />{quantidadeInvalida && <Text style={styles.warningText}>Quantidade insuficiente! Há somente {selecionado?.quantidade} unidade(s) disponíveis.</Text>}</View>
      <View style={styles.fieldGroup}><Text style={styles.label}>MOTIVO DA RETIRADA</Text><View style={styles.options}>{motivos.map(item => <TouchableOpacity key={item} onPress={() => setMotivo(item)} style={[styles.option, motivo === item && styles.optionSelected]}><Text style={[styles.optionText, motivo === item && styles.optionTextSelected]}>{item}</Text></TouchableOpacity>)}</View></View>
      <View style={styles.info}><MaterialCommunityIcons name="information-outline" size={19} color="#9B642F" /><Text style={styles.infoText}>A quantidade retirada será abatida imediatamente do estoque.</Text></View>
      <TouchableOpacity style={styles.button} onPress={salvar}><MaterialCommunityIcons name="arrow-up-circle-outline" size={20} color="#FFFFFF" /><Text style={styles.buttonText}>Registrar saída</Text></TouchableOpacity>
    </View>
    <Modal visible={modal} transparent animationType="fade" onRequestClose={() => setModal(false)}>
      <View style={styles.modalBackdrop}><View style={styles.modalCard}><Text style={styles.modalTitle}>Selecionar produto</Text><ScrollView style={styles.modalList}>{filtrados.map(p => <TouchableOpacity key={p.id} style={styles.modalItem} onPress={() => { setProdutoId(p.id); setBusca(p.nome); setModal(false); }}><View style={styles.modalProductInfo}><Text style={styles.modalName}>{p.nome}</Text><Text style={styles.helper}>{p.quantidade} unidade(s) disponíveis</Text></View><MaterialCommunityIcons name="chevron-right" size={20} color="#68746C" /></TouchableOpacity>)}{filtrados.length === 0 && <Text style={styles.helper}>Nenhum produto encontrado.</Text>}</ScrollView><TouchableOpacity onPress={() => setModal(false)} style={styles.cancelButton}><Text style={styles.cancelText}>Fechar</Text></TouchableOpacity></View></View>
    </Modal>
  </ScrollView>;
}
