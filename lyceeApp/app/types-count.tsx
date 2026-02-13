import React from 'react'
import { ScrollView, Text, View, StyleSheet } from 'react-native'
import lycees from './data/lycees-donnees-generales-v1.json'

export default function TypesCount() {
  const keys = ['LP', 'PR', 'LPO', 'LGT']
  const counts: Record<string, number> = {}
  keys.forEach(k => (counts[k] = 0))

  lycees.forEach((l: any) => {
    const sigle = (l.sigle_uai || '').toUpperCase()
    keys.forEach(k => {
      if (sigle.includes(k)) counts[k] = (counts[k] || 0) + 1
    })
  })

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Nombre par type</Text>
      {keys.map(k => (
        <View key={k} style={styles.card}>
          <Text style={styles.label}>{k}</Text>
          <Text style={styles.count}>{counts[k]}</Text>
        </View>
      ))}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  card: { backgroundColor: '#e3f2fd', padding: 16, marginBottom: 12, borderRadius: 8, alignItems: 'center', borderWidth: 2, borderColor: '#2196F3' },
  label: { fontSize: 18, fontWeight: '700', color: '#2196F3', marginBottom: 4 },
  count: { fontSize: 32, fontWeight: 'bold', color: '#2196F3' }
})
