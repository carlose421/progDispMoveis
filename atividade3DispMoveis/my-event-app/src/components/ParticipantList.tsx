import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Alert } from "react-native";
import { listParticipants, removeParticipant } from "../db/db";

type Props = {
  onRefresh?: () => void;
};

export default function ParticipantList({ onRefresh }: Props) {
  const [items, setItems] = useState<any[]>([]);

  const load = async () => {
    const data = await listParticipants();
    setItems(data);
  };

  useEffect(() => {
    load();
  }, []);

  const confirmRemove = (id: number, name: string) => {
    Alert.alert("Remover", `Remover ${name}?`, [
      { text: "Não", style: "cancel" },
      { text: "Sim", style: "destructive", onPress: async () => {
        await removeParticipant(id);
        load();
      }},
    ]);
  };

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <View style={{
          backgroundColor: '#333',
          padding: 12,
          borderRadius: 5,
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 8
        }}>
          <Text style={{ 
            color: '#FFF',
            fontSize: 16
          }}>
            {item.name}
          </Text>
          <TouchableOpacity 
            onPress={() => confirmRemove(item.id, item.name)}
            style={{
              backgroundColor: '#AA2834',
              width: 44,
              height: 44,
              borderRadius: 5,
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <Text style={{ color: '#FFF', fontSize: 24, fontWeight: 'bold' }}>-</Text>
          </TouchableOpacity>
        </View>
      )}
      ListEmptyComponent={
        <Text style={{ color: '#666', textAlign: 'center', marginTop: 32 }}>
          Nenhum participante ainda
        </Text>
      }
    />
  );
}
