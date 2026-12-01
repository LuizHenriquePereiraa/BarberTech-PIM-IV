import { Stack } from 'expo-router'

export default function Layout() {

  return (

    <Stack
      screenOptions={{
        headerShown: false
      }}
    >

      <Stack.Screen name="login" />

      <Stack.Screen name="cadastro" />

      <Stack.Screen name="home" />

      <Stack.Screen name="agendamento" />

      <Stack.Screen name="meusAgendamentos" />

      <Stack.Screen name="adminAgendamentos" />

      <Stack.Screen name="adminHome" />

    </Stack>

  )

}