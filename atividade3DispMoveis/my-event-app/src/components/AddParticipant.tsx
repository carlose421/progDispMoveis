import React, { useState } from "react";
import { View, TextInput, TouchableOpacity, Alert, Text } from "react-native";
import { addParticipant } from "../db/db";

type Props = { 
  onAdd?: () => void;
};

export default function AddParticipant({ onAdd }: Props) {
  const [name, setName] = useState("");

  const handleAdd = async () => {
    if (!name.trim()) {
      Alert.alert("Erro", "Nome é obrigatório!");
      return;
    }
    try {
      await addParticipant({ name });

      setName("");
      onAdd?.();

    } catch (error) {
      Alert.alert("Erro", String(error));  
      
    }
  };

  return (
    <View style={{ flexDirection: 'row', marginBottom: 16 }}>
      <TextInput
        placeholder="Nome do participante"
        placeholderTextColor="#666"
        value={name}
        onChangeText={setName}
        style={{ 
          flex: 1,
          backgroundColor: '#333',
          color: '#FFF',
          borderRadius: 5,
          padding: 8,
          marginRight: 8,
          height: 44
        }}
      />
      <TouchableOpacity 
        onPress={handleAdd}
        style={{
          backgroundColor: '#1B873F',
          width: 44,
          height: 44,
          borderRadius: 5,
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        <Text style={{ color: '#FFF', fontSize: 24, fontWeight: 'bold' }}>+</Text>
      </TouchableOpacity>
    </View>
  );
}
