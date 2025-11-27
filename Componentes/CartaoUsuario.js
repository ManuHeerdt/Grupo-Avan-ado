import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import foto from "../img/foto";

export default function CartaoUsuario({ nome, cargo, imagem ,cor}) {
    return (
        <View style={[estilos.cartao,{backgroundColor: cor}]}>
            <View style={estilos.header}>
                <Image source={foto[imagem]} style={estilos.foto}/> 
                <Text style={estilos.nome}>{nome}</Text>
            </View>
            <Text style={estilos.descricao}>{cargo}</Text>
        </View>
    )
}



const estilos = StyleSheet.create({

    cartao: {
        padding: 46,
        marginTop: 60,
        borderRadius: 170,
        alignItems: 'flex-start',
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 9 },
        shadowRadius: 10,
        elevation: 15,
     

    },
    header: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
    foto: { width: 120, height: 120, borderRadius: 90, marginRight: 12 },
    
    nome: { fontSize: 30, fontWeight: 'bold', marginLeft: 0 },
    descricao: { fontSize: 14, color: '#0c0b0bff', textAlign: 'center', alignSelf: 'center' }
});