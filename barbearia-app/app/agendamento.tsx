import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView
} from 'react-native'

import { Picker } from '@react-native-picker/picker'

import { Calendar } from 'react-native-calendars'

import { useState, useEffect } from 'react'

import axios from 'axios'

import AsyncStorage from '@react-native-async-storage/async-storage'

export default function Agendamento() {

  const [barbeiro, setBarbeiro] = useState('João')
  const [servico, setServico] = useState('Corte')
  const [data, setData] = useState('')
  const [horario, setHorario] = useState('09:00')

  const horarios = [
    '09:00',
    '10:00',
    '11:00',
    '14:00',
    '15:00',
    '16:00'
  ]

  const [
    horariosDisponiveis,
    setHorariosDisponiveis
  ] = useState(horarios)

  // TROQUE PELO SEU IP
  const API =
    'http://192.168.0.93:3000/agendamentos'

  async function carregarHorarios() {

    try {

      if (!data) return

      const response =
        await axios.get(

          `${API}/ocupados`,

          {
            params: {
              barbeiro,
              data
            }
          }

        )

      const ocupados =
        response.data.map(
          (item: any) => item.horario
        )

      const livres =
        horarios.filter(
          horario =>
            !ocupados.includes(horario)
        )

      setHorariosDisponiveis(livres)

      if (livres.length > 0) {
        setHorario(livres[0])
      }

    } catch (err) {

      console.log(err)

    }

  }

  useEffect(() => {

    carregarHorarios()

  }, [data, barbeiro])

  async function agendar() {

    try {

      const usuarioStorage =
        await AsyncStorage.getItem('usuario')

      const usuario =
        JSON.parse(usuarioStorage || '{}')

      if (!data) {

        Alert.alert(
          'Erro',
          'Preencha a data'
        )

        return
      }

      await axios.post(API, {

        cliente: usuario.nome,
        email: usuario.email,
        barbeiro,
        servico,
        data,
        horario

      })

      Alert.alert(
        'Sucesso',
        'Agendamento realizado'
      )

      setData('')

      carregarHorarios()

    } catch (err) {

      console.log(err)

      Alert.alert(
        'Erro',
        'Erro ao agendar'
      )

    }

  }

  return (

    <ScrollView
      style={styles.container}
      contentContainerStyle={{
        paddingBottom: 50
      }}
      showsVerticalScrollIndicator={false}
    >

      <Text style={styles.titulo}>
        Agendar Serviço
      </Text>

      <Text style={styles.label}>
        Escolha o barbeiro
      </Text>

      <View style={styles.pickerContainer}>

        <Picker
          selectedValue={barbeiro}
          onValueChange={(itemValue) =>
            setBarbeiro(itemValue)
          }
          style={styles.picker}
          dropdownIconColor="#D4AF37"
        >

          <Picker.Item
            label="João"
            value="João"
          />

          <Picker.Item
            label="Carlos"
            value="Carlos"
          />

          <Picker.Item
            label="Mateus"
            value="Mateus"
          />

        </Picker>

      </View>

      <Text style={styles.label}>
        Escolha o serviço
      </Text>

      <View style={styles.pickerContainer}>

        <Picker
          selectedValue={servico}
          onValueChange={(itemValue) =>
            setServico(itemValue)
          }
          style={styles.picker}
          dropdownIconColor="#D4AF37"
        >

          <Picker.Item
            label="Corte"
            value="Corte"
          />

          <Picker.Item
            label="Barba"
            value="Barba"
          />

          <Picker.Item
            label="Sobrancelha"
            value="Sobrancelha"
          />

        </Picker>

      </View>

      <Text style={styles.label}>
        Data
      </Text>

      <Text style={styles.label}>
  Escolha a data
</Text>

<Calendar

  minDate={
    new Date()
      .toISOString()
      .split('T')[0]
  }

  onDayPress={(day) => {

    setData(day.dateString)

  }}

  markedDates={{

    [data]: {
      selected: true,
      selectedColor: '#D4AF37'
    }

  }}

  theme={{

    backgroundColor: '#121212',
    calendarBackground: '#1E1E1E',

    dayTextColor: '#fff',

    monthTextColor: '#D4AF37',

    arrowColor: '#D4AF37',

    todayTextColor: '#D4AF37',

    textDisabledColor: '#555'

  }}

/>

      <Text style={styles.label}>
        Horário disponível
      </Text>

      <View style={styles.pickerContainer}>

        <Picker
          selectedValue={horario}
          onValueChange={(itemValue) =>
            setHorario(itemValue)
          }
          style={styles.picker}
          dropdownIconColor="#D4AF37"
        >

          {
            horariosDisponiveis.map(
              (item) => (

                <Picker.Item
                  key={item}
                  label={item}
                  value={item}
                />

              )
            )
          }

        </Picker>

      </View>

      <TouchableOpacity
        style={styles.botao}
        onPress={agendar}
      >

        <Text style={styles.botaoTexto}>
          Confirmar Agendamento
        </Text>

      </TouchableOpacity>

    </ScrollView>

  )

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#121212',
    paddingHorizontal: 20,
    paddingTop: 70
  },

  titulo: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 35
  },

  label: {
    color: '#D4AF37',
    marginBottom: 8,
    fontSize: 16,
    fontWeight: '600'
  },

  input: {
    backgroundColor: '#1E1E1E',
    color: '#fff',
    padding: 16,
    borderRadius: 14,
    marginBottom: 20,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#2A2A2A'
  },

  pickerContainer: {
    backgroundColor: '#1E1E1E',
    borderRadius: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    overflow: 'hidden'
  },

  picker: {
    color: '#fff'
  },

  botao: {
    backgroundColor: '#D4AF37',
    padding: 18,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 30
  },

  botaoTexto: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 18
  }

})