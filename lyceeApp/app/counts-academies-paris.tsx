import React from 'react'
import { ScrollView, Text, View, StyleSheet } from 'react-native'
import lycees from './data/lycees-donnees-generales-v1.json'

export default function CountsAcademiesParis() {
  const academies = ['Paris', 'Versailles', 'Créteil']
  const counts: Record<string, number> = {}
  academies.forEach(a => (counts[a] = 0))

  lycees.forEach((l: any) => {
    if (academies.includes(l.academie)) counts[l.academie] = (counts[l.academie] || 0) + 1
  })

  const total = academies.reduce((s, a) => s + (counts[a] || 0), 0)

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Nombre de lycées — Région parisienne</Text>
      {academies.map(a => (
        <View key={a} style={styles.card}>
          <Text style={styles.label}>{a}</Text>
          <Text style={styles.count}>{counts[a]}</Text>
        </View>
      ))}
      <View style={styles.totalCard}>
        <Text style={styles.totalLabel}>Total (3 académies)</Text>
        <Text style={styles.totalCount}>{total}</Text>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  card: { backgroundColor: '#f0f0f0', padding: 16, marginBottom: 12, borderRadius: 8, alignItems: 'center', borderWidth: 1, borderColor: '#ddd' },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  count: { fontSize: 28, fontWeight: 'bold', color: '#007AFF' },
  totalCard: { backgroundColor: '#e8f5e9', padding: 16, marginTop: 12, borderRadius: 8, alignItems: 'center', borderLeftWidth: 4, borderLeftColor: '#4CAF50' },
  totalLabel: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  totalCount: { fontSize: 32, fontWeight: 'bold', color: '#4CAF50' }
})
