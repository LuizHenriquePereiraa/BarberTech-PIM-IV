import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native'

import { router } from 'expo-router'

import axios from 'axios'

import { useState } from 'react'

export default function Cadastro() {

  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')

  // TROQUE PELO SEU IP
  const API = 'http://192.168.0.93:3000/usuarios'

  async function cadastrar() {

    try {

      await axios.post(API, {

        nome,
        email,
        senha

      })

      Alert.alert(
        'Sucesso',
        'Conta criada com sucesso'
      )

      router.push('/login')

    } catch (err) {

      console.log(err)

      Alert.alert(
        'Erro',
        'Erro ao cadastrar'
      )

    }

  }

  return (

    <View style={styles.container}>

      <Text style={styles.titulo}>
        Criar Conta
      </Text>

      <TextInput
        placeholder="Nome"
        placeholderTextColor="#999"
        style={styles.input}
        value={nome}
        onChangeText={setNome}
      />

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
        onPress={cadastrar}
      >

        <Text style={styles.textoBotao}>
          Criar Conta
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

  titulo: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 30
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
    borderRadius: 12,
    marginTop: 10
  },

  textoBotao: {
    textAlign: 'center',
    color: '#000',
    fontWeight: 'bold',
    fontSize: 18
  }

})