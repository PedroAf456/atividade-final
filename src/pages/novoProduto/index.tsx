import React, { useState } from 'react';
import { Alert, Modal, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { styles } from './styles';
import { useEstoque } from '../../context/EstoqueContext';
export default function NovoProduto() {
  const { cadastrarProduto } = useEstoque();
  const [nome, setNome] = useState('');
  const [categoria, setCategoria] = useState('');
  const [categoriaModal, setCategoriaModal] = useState(false);
  const categorias = ['Acessórios', 'Áudio', 'Cabos', 'Computadores', 'Monitores', 'Periféricos', 'Peças', 'Outros'];
  const [quantidade, setQuantidade] = useState('');
  const [preco, setPreco] = useState('');
  function salvar() {
    const qtd = Number(quantidade);
    const valor = Number(preco.replace(',', '.'));
    if (!nome.trim() || !categoria.trim() || !quantidade.trim() || !preco.trim()) return Alert.alert('Atenção', 'Preencha todos os campos.');
    if (!Number.isInteger(qtd) || qtd < 0 || !Number.isFinite(valor) || valor < 0) return Alert.alert('Dados inválidos', 'Informe quantidade inteira e preço válido.');
    cadastrarProduto({ nome: nome.trim(), categoria: categoria.trim(), quantidade: qtd, preco: valor });
    Alert.alert('Sucesso', 'Produto cadastrado no estoque.');
    setNome(''); setCategoria(''); setQuantidade(''); setPreco('');
  }
  const field = (label: string, value: string, change: (v: string) => void, placeholder: string, numeric = false) => <View style={styles.fieldGroup}>
    <Text style={styles.label}>{label}</Text><TextInput style={styles.input} value={value} onChangeText={change} placeholder={placeholder} placeholderTextColor="#9299A5" keyboardType={numeric ? 'numeric' : 'default'} />
  </View>;
  return <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
    <View style={styles.intro}><View style={styles.iconBox}><MaterialCommunityIcons name="package-variant-plus" size={27} color="#287A55" /></View><Text style={styles.heading}>Cadastrar produto</Text><Text style={styles.subtitle}>Adicione um novo item ao seu inventário.</Text></View>
    <View style={styles.card}>
      {field('NOME DO PRODUTO', nome, setNome, 'Ex.: Teclado sem fio')}
      <View style={styles.fieldGroup}>
        <Text style={styles.label}>CATEGORIA</Text>
        <TouchableOpacity style={styles.categorySelect} onPress={() => setCategoriaModal(true)}>
          <Text style={[styles.categorySelectText, categoria ? styles.categorySelectTextSelected : styles.categorySelectTextPlaceholder]}>{categoria || 'Escolha uma categoria'}</Text>
          <MaterialCommunityIcons name="chevron-down" size={23} color="#68746C" />
        </TouchableOpacity>
      </View>
      <View style={styles.row}><View style={styles.half}>{field('QUANTIDADE', quantidade, setQuantidade, '0', true)}</View><View style={styles.half}>{field('PREÇO UNITÁRIO (R$)', preco, setPreco, '0,00', true)}</View></View>
      <TouchableOpacity style={styles.button} onPress={salvar}><MaterialCommunityIcons name="plus-circle-outline" size={20} color="#FFFFFF" /><Text style={styles.buttonText}>Cadastrar produto</Text></TouchableOpacity>
    </View>
    <Modal visible={categoriaModal} transparent animationType="fade" onRequestClose={() => setCategoriaModal(false)}>
      <View style={styles.modalBackdrop}><View style={styles.modalCard}>
        <Text style={styles.modalTitle}>Escolher categoria</Text>
        {categorias.map(item => <TouchableOpacity key={item} style={styles.categoryItem} onPress={() => { setCategoria(item); setCategoriaModal(false); }}>
          <Text style={styles.categoryText}>{item}</Text>
          {categoria === item && <MaterialCommunityIcons name="check" size={20} color="#287A55" />}
        </TouchableOpacity>)}
        <TouchableOpacity onPress={() => setCategoriaModal(false)} style={styles.cancelButton}><Text style={styles.cancelText}>Fechar</Text></TouchableOpacity>
      </View></View>
    </Modal>
  </ScrollView>;
}
