import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert
} from 'react-native'

import AsyncStorage from '@react-native-async-storage/async-storage'

import { useEffect, useState } from 'react'

import { router } from 'expo-router'

import {
  FontAwesome5
} from '@expo/vector-icons'

export default function Home() {

  const [nome, setNome] = useState('')

  async function carregarUsuario() {

    const usuarioStorage =
      await AsyncStorage.getItem('usuario')

    const usuario =
      JSON.parse(usuarioStorage || '{}')

    setNome(usuario.nome)

  }

  async function sair() {

    await AsyncStorage.removeItem('usuario')

    Alert.alert(
      'Sessão encerrada'
    )

    router.replace('/login')

  }

  useEffect(() => {

    carregarUsuario()

  }, [])

  return (

    <View style={styles.container}>

      <View style={styles.topo}>

        <Text style={styles.titulo}>
          BarberTech
        </Text>

        <Text style={styles.subtitulo}>
          Olá, {nome} 👋
        </Text>

      </View>

      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          router.push('/agendamento')
        }
      >

        <FontAwesome5
          name="calendar-plus"
          size={30}
          color="#D4AF37"
        />

        <Text style={styles.cardTexto}>
          Novo Agendamento
        </Text>

      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          router.push('/meusAgendamentos')
        }
      >

        <FontAwesome5
          name="calendar-alt"
          size={30}
          color="#D4AF37"
        />

        <Text style={styles.cardTexto}>
          Meus Agendamentos
        </Text>

      </TouchableOpacity>

      <TouchableOpacity
        style={styles.sair}
        onPress={sair}
      >

        <Text style={styles.sairTexto}>
          Sair
        </Text>

      </TouchableOpacity>

    </View>

  )

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#121212',
    padding: 25,
    justifyContent: 'center'
  },

  topo: {
    marginBottom: 50
  },

  titulo: {
    color: '#D4AF37',
    fontSize: 38,
    fontWeight: 'bold'
  },

  subtitulo: {
    color: '#fff',
    fontSize: 22,
    marginTop: 10
  },

  card: {
    backgroundColor: '#1E1E1E',
    padding: 25,
    borderRadius: 20,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2A2A2A'
  },

  cardTexto: {
    color: '#fff',
    fontSize: 20,
    marginLeft: 20,
    fontWeight: '600'
  },

  sair: {
    backgroundColor: '#8B0000',
    padding: 18,
    borderRadius: 15,
    marginTop: 30
  },

  sairTexto: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold'
  }

})