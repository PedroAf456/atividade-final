import React, { useState } from 'react';
import { Alert, Modal, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { styles } from './styles';
import { useEstoque } from '../../context/EstoqueContext';
export default function ControleEstoque() {
  const { produtos, adicionarEstoque } = useEstoque();
  const [produtoId, setProdutoId] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [modal, setModal] = useState(false);
  const produtoSelecionado = produtos.find(p => p.id === produtoId);
  function abrirReposicao(id: string) { setProdutoId(id); setQuantidade(''); setModal(true); }
  function confirmarReposicao() {
    if (!quantidade.trim()) return Alert.alert('Atenção', 'Informe quantas unidades deseja adicionar.');
    const resultado = adicionarEstoque(produtoId, Number(quantidade));
    Alert.alert(resultado.sucesso ? 'Estoque atualizado' : 'Não foi possível atualizar', resultado.mensagem);
    if (resultado.sucesso) setModal(false);
  }
  const baixos = produtos.filter(p => p.quantidade <= 5).length;
  return <ScrollView style={styles.container} contentContainerStyle={styles.content}>
    <View style={styles.intro}><View style={styles.iconBox}><MaterialCommunityIcons name="warehouse" size={27} color="#287A55" /></View><Text style={styles.heading}>Controle de estoque</Text><Text style={styles.subtitle}>Acompanhe a disponibilidade dos seus produtos.</Text></View>
    <View style={styles.summaryRow}><View style={styles.summaryCard}><Text style={styles.summaryNumber}>{produtos.length.toString().padStart(2, '0')}</Text><Text style={styles.summaryLabel}>Produtos</Text></View><View style={styles.summaryCard}><Text style={[styles.summaryNumber, { color: '#C16A2B' }]}>{baixos.toString().padStart(2, '0')}</Text><Text style={styles.summaryLabel}>Estoque baixo</Text></View></View>
    <View style={styles.listHeader}><Text style={styles.sectionTitle}>Produtos cadastrados</Text><Text style={styles.count}>{produtos.length} itens</Text></View>
    {produtos.map(product => {
      const low = product.quantidade <= 5;
      return <View key={product.id} style={styles.productCard}>
        <View style={styles.productIcon}><MaterialCommunityIcons name="package-variant" size={23} color="#287A55" /></View>
        <View style={styles.productInfo}><Text style={styles.productName}>{product.nome}</Text><Text style={styles.category}>{product.categoria} • R$ {product.preco.toFixed(2).replace('.', ',')}</Text><View style={[styles.status, low ? styles.lowStatus : styles.okStatus]}><View style={[styles.dot, low ? styles.lowDot : styles.okDot]} /><Text style={[styles.statusText, low ? styles.lowText : styles.okText]}>{product.quantidade === 0 ? 'Sem estoque' : low ? 'Estoque baixo' : 'Em estoque'}</Text></View></View>
        <View style={styles.quantityBox}><Text style={styles.quantity}>{product.quantidade}</Text><Text style={styles.unit}>unidades</Text><TouchableOpacity style={styles.addButton} onPress={() => abrirReposicao(product.id)}><MaterialCommunityIcons name="plus" size={15} color="#FFFFFF" /><Text style={styles.addButtonText}>Adicionar</Text></TouchableOpacity></View>
      </View>;
    })}
    {produtos.length === 0 && <Text style={styles.footer}>Nenhum produto cadastrado.</Text>}
    <Modal visible={modal} transparent animationType="fade" onRequestClose={() => setModal(false)}>
      <View style={styles.modalBackdrop}><View style={styles.modalCard}>
        <Text style={styles.modalTitle}>Adicionar ao estoque</Text>
        <Text style={styles.modalSubtitle}>{produtoSelecionado?.nome} • saldo atual: {produtoSelecionado?.quantidade}</Text>
        <Text style={styles.modalLabel}>QUANTIDADE A ADICIONAR</Text>
        <TextInput style={styles.modalInput} value={quantidade} onChangeText={setQuantidade} keyboardType="number-pad" placeholder="Ex.: 10" placeholderTextColor="#9299A5" />
        <TouchableOpacity style={styles.confirmButton} onPress={confirmarReposicao}><Text style={styles.confirmText}>Confirmar entrada</Text></TouchableOpacity>
        <TouchableOpacity style={styles.closeButton} onPress={() => setModal(false)}><Text style={styles.closeText}>Cancelar</Text></TouchableOpacity>
      </View></View>
    </Modal>
  </ScrollView>;
}
