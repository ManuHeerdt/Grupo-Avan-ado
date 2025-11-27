import React from 'react';
import { ScrollView, View, Text, Image, Button } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Titulo from './Componentes/Titulo';
import Saudacao from './Componentes/Saudacao';
import FotoPerfil from './Componentes/FotoPerfil';
import CartaoUsuario from './Componentes/CartaoUsuario';
import SegundaTela from './Componentes/SegundaTela';

const Stack = createNativeStackNavigator();

function Home({ navigation }) {
  return (
    <ScrollView>
      <Titulo />
      <Saudacao nome="Emanuelly" />
      <FotoPerfil />

      <View style={{ marginHorizontal: 16, marginTop: 8 }}>
        <Button title="Suas chamadas perdidas" onPress={() => navigation.navigate('Segunda')}
        color="#40b40bff" />
      </View>

      <CartaoUsuario
        nome="Ana Clara Souza"
        imagem="perfil02"
        cor="#a50d0dff"
      />
      <CartaoUsuario
        nome="Beatriz Souza"
        imagem="perfil03"
        cor="#40b40bff"
      />
      <CartaoUsuario
        nome="Mariana Gomes"
        imagem="perfil04"
        cor="#40b40bff"
      />
        <CartaoUsuario
         nome="Camila Costa"
         imagem="perfil05"
         cor="#b40b0bff"
      />
    </ScrollView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={Home} options={{ title: 'Página Inicial' }} />
        <Stack.Screen name="Segunda" component={SegundaTela} options={{ title: 'Segunda Tela' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
