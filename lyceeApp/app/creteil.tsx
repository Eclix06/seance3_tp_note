import React from 'react'
import { ScrollView, Text, View, StyleSheet } from 'react-native'
import lycees from './data/lycees-donnees-generales-v1.json'

export default function Creteil() {
  const list = lycees.filter((l: any) => l.code_academie === '024' || l.academie === 'Créteil')

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Lycées — Académie de Créteil</Text>
      {list.map((l: any, i: number) => (
        <View key={i} style={styles.card}>
          <Text style={styles.item}>{l.nom_etablissement}</Text>
          <Text style={styles.subtitle}>{l.libelle || l.code_postal}</Text>
        </View>
      ))}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  card: { backgroundColor: '#f5f5f5', padding: 12, marginBottom: 12, borderRadius: 8, borderLeftWidth: 4, borderLeftColor: '#007AFF' },
  item: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#666' }
})
