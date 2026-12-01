import React, { useState } from 'react';
import { Alert, Image, Text, View } from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { style } from './styles';
import Logo from '../../assets/logo.png';
import { Input } from '../../components/input';
import { Button } from '../../components/Button';
export default function Login() {
  const navigation = useNavigation<NavigationProp<any>>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(true);
  const [loading, setLoading] = useState(false);
  function getLogin() {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Atenção', 'Informe o e-mail e a senha.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (email.trim().toLowerCase() === 'admin@estoque.com' && password === '123456') {
        navigation.reset({ index: 0, routes: [{ name: 'BottomRoutes' }] });
      } else {
        Alert.alert('Acesso negado', 'Credenciais inválidas. Use admin@estoque.com e 123456.');
      }
    }, 700);
  }
  return <View style={style.container}>
    <View style={style.boxTop}>
      <Image source={Logo} style={style.logo} />
      <Text style={style.text}>Gestão de Estoque</Text>
    </View>
    <View style={style.boxMid}>
      <Input value={email} onChangeText={setEmail} title="E-MAIL" placeholder="admin@estoque.com" autoCapitalize="none" keyboardType="email-address" IconRight={MaterialIcons} icontRightName="email" />
      <Input value={password} onChangeText={setPassword} title="SENHA" placeholder="Digite sua senha" secureTextEntry={showPassword} IconRight={MaterialIcons} icontRightName="remove-red-eye" onIconRightPress={() => setShowPassword(!showPassword)} />
    </View>
    <View style={style.boxBottom}><Button text="ENTRAR" loading={loading} disabled={loading} onPress={getLogin} /></View>
    <Text style={style.textBottom}>Acesso demonstrativo: admin@estoque.com / 123456</Text>
  </View>;
}
