import React from 'react'
import { ScrollView, View, Text, StyleSheet, Pressable } from 'react-native'
import { Link } from 'expo-router'

export default function Home() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>lyceeApp</Text>
        <Text style={styles.subtitle}>Gestion des lycées d'Île-de-France</Text>
      </View>

      <Text style={styles.sectionTitle}>Explorez les données</Text>

      <Link href="/creteil" asChild>
        <Pressable style={styles.card}>
          <Text style={styles.cardTitle}>Créteil</Text>
          <Text style={styles.cardText}>Liste des lycées de l'académie de Créteil</Text>
          <Text style={styles.cardArrow}>→</Text>
        </Pressable>
      </Link>

      <Link href="/prives-paris" asChild>
        <Pressable style={styles.card}>
          <Text style={styles.cardTitle}>Privés Paris</Text>
          <Text style={styles.cardText}>Liste des lycées privés de la région parisienne</Text>
          <Text style={styles.cardArrow}>→</Text>
        </Pressable>
      </Link>

      <Link href="/types-count" asChild>
        <Pressable style={styles.card}>
          <Text style={styles.cardTitle}>Types de lycées</Text>
          <Text style={styles.cardText}>Nombre par type (LP, PR, LPO, LGT)</Text>
          <Text style={styles.cardArrow}>→</Text>
        </Pressable>
      </Link>

      <Link href="/mails-versailles" asChild>
        <Pressable style={styles.card}>
          <Text style={styles.cardTitle}>Versailles</Text>
          <Text style={styles.cardText}>Adresses mail — académie de Versailles</Text>
          <Text style={styles.cardArrow}>→</Text>
        </Pressable>
      </Link>

      <Link href="/counts-academies-paris" asChild>
        <Pressable style={styles.card}>
          <Text style={styles.cardTitle}>Région parisienne</Text>
          <Text style={styles.cardText}>Nombre de lycées — académies région parisienne</Text>
          <Text style={styles.cardArrow}>→</Text>
        </Pressable>
      </Link>

      <Text style={styles.footer}>Navigation via expo-router</Text>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 40 },
  header: { marginBottom: 32, marginTop: 12 },
  title: { fontSize: 32, fontWeight: '800', color: '#007AFF', marginBottom: 4 },
  subtitle: { fontSize: 16, color: '#666', fontWeight: '500' },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 16, color: '#333' },
  card: {
    backgroundColor: '#f8f9fb',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 5,
    borderLeftColor: '#007AFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 12
  },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#333', marginBottom: 4, flex: 1 },
  cardText: { fontSize: 13, color: '#666', flex: 1 },
  cardArrow: { fontSize: 20, color: '#007AFF', fontWeight: 'bold', marginLeft: 8 },
  footer: { marginTop: 40, textAlign: 'center', color: '#999', fontSize: 12, fontWeight: '500' }
})


