import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert
} from 'react-native'

import { useEffect, useState } from 'react'

import axios from 'axios'

export default function AdminAgendamentos() {

  const [agendamentos, setAgendamentos] =
    useState([])

  // TROQUE PELO SEU IP
  const API =
    'http://192.168.0.93:3000/agendamentos'

  async function carregarAgendamentos() {

    try {

      const response =
        await axios.get(API)

      setAgendamentos(response.data)

    } catch (err) {

      console.log(err)

    }

  }

  async function cancelarAgendamento(id: number) {

    try {

      await axios.delete(`${API}/${id}`)

      Alert.alert(
        'Sucesso',
        'Agendamento cancelado'
      )

      carregarAgendamentos()

    } catch (err) {

      console.log(err)

      Alert.alert(
        'Erro',
        'Erro ao cancelar'
      )

    }

  }

  useEffect(() => {

    carregarAgendamentos()

  }, [])

  return (

    <View style={styles.container}>

      <Text style={styles.titulo}>
        Painel Administrativo
      </Text>

      <FlatList
        data={agendamentos}
        keyExtractor={(item: any) =>
          item.id.toString()
        }
        renderItem={({ item }: any) => (

          <View style={styles.card}>

            <Text style={styles.nome}>
              👤 {item.cliente}
            </Text>

            <Text style={styles.texto}>
              📧 {item.email}
            </Text>

            <Text style={styles.texto}>
              👨‍🦱 Barbeiro: {item.barbeiro}
            </Text>

            <Text style={styles.texto}>
              ✂️ Serviço: {item.servico}
            </Text>

            <Text style={styles.texto}>
              📅 Data: {item.data}
            </Text>

            <Text style={styles.texto}>
              ⏰ Horário: {item.horario}
            </Text>

            <TouchableOpacity
              style={styles.botaoCancelar}
              onPress={() =>
                cancelarAgendamento(item.id)
              }
            >

              <Text style={styles.botaoTexto}>
                Cancelar Agendamento
              </Text>

            </TouchableOpacity>

          </View>

        )}
      />

    </View>

  )

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#121212',
    padding: 20,
    paddingTop: 70
  },

  titulo: {
    color: '#D4AF37',
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 25
  },

  card: {
    backgroundColor: '#1E1E1E',
    padding: 20,
    borderRadius: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#2A2A2A'
  },

  nome: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12
  },

  texto: {
    color: '#DDD',
    fontSize: 16,
    marginBottom: 8
  },

  botaoCancelar: {
    backgroundColor: '#8B0000',
    padding: 14,
    borderRadius: 12,
    marginTop: 18,
    alignItems: 'center'
  },

  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16
  }

})