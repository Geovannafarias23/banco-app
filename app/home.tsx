import React, { useState } from "react";
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import BankRepository from "../repositories/BankRepository";

export default function Home() {
  const [codigo, setCodigo] = useState("");
  const [banco, setBanco] = useState<any>(null);
  const [erro, setErro] = useState("");

  const buscarBanco = async () => {
    try {
      setErro("");
      setBanco(null);

      const dados = await BankRepository.buscarBancoPorCodigo(codigo);

      setBanco(dados);
    } catch (error) {
      setErro("Banco não encontrado.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Consulta de Bancos</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o código do banco"
        keyboardType="numeric"
        value={codigo}
        onChangeText={setCodigo}
      />

      <TouchableOpacity style={styles.botao} onPress={buscarBanco}>
        <Text style={styles.textoBotao}>Buscar</Text>
      </TouchableOpacity>

      {banco && (
        <View style={styles.resultado}>
          <Text>Nome: {banco.name}</Text>
          <Text>Nome Completo: {banco.fullName}</Text>
          <Text>Código: {banco.code}</Text>
          <Text>ISPB: {banco.ispb}</Text>
        </View>
      )}

      {erro ? <Text style={styles.erro}>{erro}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 5,
    marginBottom: 15,
  },
  botao: {
    backgroundColor: "#007BFF",
    padding: 12,
    borderRadius: 5,
    alignItems: "center",
  },
  textoBotao: {
    color: "#fff",
    fontWeight: "bold",
  },
  resultado: {
    marginTop: 20,
  },
  erro: {
    marginTop: 20,
    color: "red",
    fontWeight: "bold",
  },
});