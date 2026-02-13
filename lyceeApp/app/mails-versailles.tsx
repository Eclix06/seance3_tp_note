import React from 'react'
import { ScrollView, Text, View, StyleSheet } from 'react-native'
import lycees from './data/lycees-donnees-generales-v1.json'

export default function MailsVersailles() {
  const list = lycees.filter((l: any) => l.academie === 'Versailles' || l.code_academie === '025')

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Adresses mail — Académie de Versailles</Text>
      {list.map((l: any, i: number) => (
        <View key={i} style={styles.itemContainer}>
          <Text style={styles.lycee}>{l.nom_etablissement}</Text>
          <Text style={styles.mail}>{l.mail || '—'}</Text>
        </View>
      ))}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  itemContainer: { backgroundColor: '#fff9e6', padding: 12, marginBottom: 12, borderRadius: 8, borderLeftWidth: 4, borderLeftColor: '#ffc107' },
  lycee: { color: '#d32f2f', fontWeight: '700', marginBottom: 6, fontSize: 15 },
  mail: { backgroundColor: '#ffeb3b', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4, fontWeight: '500', color: '#333', fontSize: 13 }
})
