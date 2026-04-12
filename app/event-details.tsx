import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams, Color } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { DADOS_EVENTOS } from '../mocks/event';
import { useCart } from '../contexts/CartContext';
import { theme } from '../constants/theme';

export default function EventDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { addToCart } = useCart();

  const event = DADOS_EVENTOS.find((e: any) => e.id === id);

  if (!event) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Evento não encontrado</Text>
      </SafeAreaView>
    );
  }

  const handleAddToCart = () => {
    addToCart(event);
    // Talvez mostrar um toast ou navegar para cart
    router.push('/(tabs)/cart');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <FontAwesome name="arrow-left" size={24} color={theme.colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>{event.titulo}</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        <Image source={{ uri: event.imagem }} style={styles.eventImage} />

        <View style={styles.content}>
          <Text style={styles.title}>{event.titulo}</Text>

          <View style={styles.quickInfo}>
            <View style={styles.infoItem}>
              <FontAwesome name="calendar" size={20} color={theme.colors.accent} />
              <Text style={styles.infoText}>{event.data}</Text>
            </View>
            <View style={styles.infoItem}>
              <FontAwesome name="map-marker" size={20} color={theme.colors.accent} />
              <Text style={styles.infoText}>{event.local}</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Sobre o evento</Text>
            <Text style={styles.description}>
              Este é um evento incrível onde você poderá aprender e se divertir com temas relacionados à tecnologia e desenvolvimento.
              Venha participar de palestras, workshops e networking com profissionais da área. Não perca essa oportunidade única de expandir seus conhecimentos e fazer novas conexões.
              O evento conta com uma programação diversificada, incluindo sessões interativas, demonstrações práticas e momentos de confraternização.
              Prepare-se para uma experiência enriquecedora que certamente marcará sua carreira e sua vida pessoal.
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.actionButton} onPress={handleAddToCart}>
          <Text style={styles.actionButtonText}>Garantir Ingresso - {event.preco} </Text>

        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.medium,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.textSecondary,
  },
  backButton: {
    marginRight: theme.spacing.medium,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.textPrimary,
  },
  scrollView: {
    flex: 1,
  },
  eventImage: {
    width: '100%',
    height: 200,
  },
  content: {
    padding: theme.spacing.medium,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.medium,
  },
  quickInfo: {
    marginBottom: theme.spacing.large,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.small,
  },
  infoText: {
    fontSize: 16,
    color: theme.colors.textPrimary,
    marginLeft: theme.spacing.small,
  },
  section: {
    marginBottom: theme.spacing.large,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.medium,
  },
description: {
  textAlign: 'justify',
  fontSize: 16,
  color: theme.colors.textPrimary,
  lineHeight: 24,
},
  footer: {
    padding: theme.spacing.medium,
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.textSecondary,
  },
  actionButton: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.medium,
    borderRadius: theme.borderRadius.medium,
    alignItems: 'center',
  },
  actionButtonText: {
    color: theme.colors.surface,
    fontSize: 18,
    fontWeight: 'bold',
  },
});