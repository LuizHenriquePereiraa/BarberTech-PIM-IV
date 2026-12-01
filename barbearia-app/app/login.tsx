import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native'

import { router } from 'expo-router'

import { FontAwesome5 } from '@expo/vector-icons'

import { useState } from 'react'

import axios from 'axios'

import AsyncStorage from '@react-native-async-storage/async-storage'

export default function Login() {

  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')

  // TROQUE PELO SEU IP
  const API = 'http://192.168.0.93:3000/usuarios/login'

  async function login() {

    try {

      const response = await axios.post(API, {

        email,
        senha

      })

      console.log(response.data)

      if (response.data.success) {

        await AsyncStorage.setItem(
          'usuario',
          JSON.stringify(response.data.usuario)
        )

        if (email === 'chefe') {

        router.replace('/adminHome')

        } else {

        router.replace('/home')

        }

      } else {

        Alert.alert(
          'Erro',
          'E-mail ou senha inválidos'
        )

      }

    } catch (err: any) {

  console.log('ERRO LOGIN')

  console.log(err.response?.data)

  console.log(err.message)

  Alert.alert(
    'Erro',
    'Erro ao fazer login'
  )

}

  }

  return (

    <View style={styles.container}>

      <View style={styles.logoContainer}>

        <FontAwesome5
          name="cut"
          size={60}
          color="#D4AF37"
        />

        <Text style={styles.logo}>
          BarberTech
        </Text>

      </View>

      <TextInput
        placeholder="E-mail"
        placeholderTextColor="#999"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Senha"
        placeholderTextColor="#999"
        secureTextEntry
        style={styles.input}
        value={senha}
        onChangeText={setSenha}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={login}
      >

        <Text style={styles.textoBotao}>
          Entrar
        </Text>

      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.push('/cadastro')}
      >

        <Text style={styles.cadastro}>
          Não possui conta? Cadastre-se
        </Text>

      </TouchableOpacity>

    </View>

  )

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#121212',
    justifyContent: 'center',
    padding: 25
  },

  logoContainer: {
    alignItems: 'center',
    marginBottom: 50
  },

  logo: {
    color: '#fff',
    fontSize: 36,
    fontWeight: 'bold',
    marginTop: 15
  },

  input: {
    backgroundColor: '#1E1E1E',
    color: '#fff',
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#333'
  },

  botao: {
    backgroundColor: '#D4AF37',
    padding: 18,
    borderRadius: 12
  },

  textoBotao: {
    textAlign: 'center',
    color: '#000',
    fontWeight: 'bold',
    fontSize: 18
  },

  cadastro: {
    color: '#D4AF37',
    textAlign: 'center',
    marginTop: 25
  }

})