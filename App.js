import React from 'react';
import { ScrollView, View, Text, Image } from 'react-native';
import Titulo from './Componentes/Titulo';
import Saudacao from './Componentes/Saudacao';
import FotoPerfil from './Componentes/FotoPerfil';
import CartaoUsuario from './Componentes/CartaoUsuario';

export default function App() {
   return <ScrollView 
    >
      <Titulo />
      <Saudacao nome='Emanuelly' />
      <FotoPerfil />
      <CartaoUsuario
         
      />
   
   </ScrollView>
}
