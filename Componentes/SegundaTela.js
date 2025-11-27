import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function SegundaTela({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chamadas perdidas:
      <Text style={{ fontWeight: 'bold'}}> Nenhuma chamada perdida</Text>

      </Text>
      <Button title="Voltar" onPress={() => navigation.goBack()} 
        color="#b30c0cff"/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  title: {
    fontSize: 20,
    marginBottom: 12,
  },
});
