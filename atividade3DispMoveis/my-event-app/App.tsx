import React, { useState, useCallback } from "react";
import { SafeAreaView, Text, View, StatusBar } from "react-native";
import AddParticipant from "./src/components/AddParticipant";
import ParticipantList from "./src/components/ParticipantList";

export default function App() {  
  const [refreshKey, setRefreshKey] = useState(0);

  const handleParticipantAdded = useCallback(() => {
    setRefreshKey(prev => prev + 1);   
  }, []);
  
  return (   
    <View style={{ flex: 1, backgroundColor: '#1A1A1A' }}>
      <StatusBar barStyle="light-content" backgroundColor="#1A1A1A" />
      <SafeAreaView style={{ flex: 1, padding: 16 }}>
        <Text style={{ 
          fontSize: 24, 
          fontWeight: "bold", 
          marginBottom: 24,
          color: '#FFF',
          textAlign: 'center'
        }}>  
          Nome do evento  
        </Text>  
        <Text style={{
          color: '#FFF',
          fontSize: 16,
          marginBottom: 8
        }}>
          Participantes
        </Text>
        <AddParticipant onAdd={handleParticipantAdded} />
        <View style={{ height: 12 }} />
        <ParticipantList key={refreshKey} />
      </SafeAreaView>
    </View>
  );
}
