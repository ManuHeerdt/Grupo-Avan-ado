import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import foto from "../img/foto";

export default function CartaoUsuario({ nome, cargo, imagem }) {
    return (
        <View style={estilos.cartao}>
            <Image source={foto[imagem]} style={estilos.foto} />
            <Text style={estilos.nome}>{nome}</Text>
            <Text style={estilos.descricao}>{cargo}</Text>
        </View>
    )
}



const estilos = StyleSheet.create({

    cartao: {
        backgroundColor: '#7e7e7eff',
        padding: 16,
        marginTop: 15,
        borderRadius: 10,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { widht: 0, height: 2 },
        shadowRadius: 5,
        elevation: 5,

    },
    foto: { width: 80, height: 80, borderRadius: 40, marginBottom: 10, },
    
    nome: { fontSize: 18, fontWeight: 'bold' },
    descricao: { fontSize: 14, color: '#0c0b0bff', textAlign: 'center' }
});