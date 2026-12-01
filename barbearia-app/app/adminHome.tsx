import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native'

import { router } from 'expo-router'

import {
  FontAwesome5
} from '@expo/vector-icons'

export default function AdminHome() {

  return (

    <View style={styles.container}>

      <Text style={styles.titulo}>
        Painel Admin
      </Text>

      <Text style={styles.subtitulo}>
        Controle da Barbearia
      </Text>

      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          router.push('/adminAgendamentos')
        }
      >

        <FontAwesome5
          name="calendar-alt"
          size={30}
          color="#D4AF37"
        />

        <Text style={styles.cardTexto}>
          Ver Agendamentos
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

  titulo: {
    color: '#D4AF37',
    fontSize: 38,
    fontWeight: 'bold'
  },

  subtitulo: {
    color: '#fff',
    fontSize: 20,
    marginTop: 10,
    marginBottom: 50
  },

  card: {
    backgroundColor: '#1E1E1E',
    padding: 25,
    borderRadius: 20,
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
  }

})