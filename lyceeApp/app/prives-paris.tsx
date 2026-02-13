import React from 'react'
import { ScrollView, Text, View, StyleSheet } from 'react-native'
import lycees from './data/lycees-donnees-generales-v1.json'

export default function PrivesParis() {
  const list = lycees.filter((l: any) => (l.academie === 'Paris' || l.code_academie === '001') && l.statut && l.statut.toLowerCase().includes('privé'))

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Lycées privés — région parisienne (extrait)</Text>
      {list.map((l: any, i: number) => (
        <View key={i} style={styles.card}>
          <Text style={styles.item}>{l.nom_etablissement}</Text>
          <Text style={styles.subtitle}>Code postal: {l.code_postal}</Text>
        </View>
      ))}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  card: { backgroundColor: '#fff3cd', padding: 12, marginBottom: 12, borderRadius: 8, borderLeftWidth: 4, borderLeftColor: '#ff6b6b' },
  item: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#666' }
})
