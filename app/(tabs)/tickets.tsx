
import React from 'react';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCart } from '../../contexts/CartContext';
import { theme } from '../../constants/theme';

export default function TicketsScreen() {
  const { purchasedTickets } = useCart();
  const totalBilhetes = purchasedTickets.length;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Meus Bilhetes</Text>
        <Text style={styles.subtitle}>{totalBilhetes} {totalBilhetes === 1 ? 'bilhete' : 'bilhetes'}</Text>
      </View>

      {totalBilhetes === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Nenhum bilhete comprado ainda.</Text>
        </View>
      ) : (
        <FlatList
          data={purchasedTickets}
          keyExtractor={(item) => item.code}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={{ uri: item.event.imagem }} style={styles.image} />
              <View style={styles.details}>
                <Text style={styles.titleCard} numberOfLines={2}>{item.event.titulo}</Text>
                <View style={styles.metaContainer}>
                  <Text style={styles.metaText}>{item.event.data}</Text>
                </View>
                <View style={styles.metaContainer}>
                  <Text style={styles.metaText}>{item.event.local}</Text>
                </View>
                <View style={styles.codeContainer}>
                  <Text style={styles.codeText}>{item.code}</Text>
                </View>
              </View>
            </View>
          )}
        />
      )}
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome } from '@expo/vector-icons';
import { COLORS, TYPOGRAPHY } from '../constants/theme';

// Mock data for tickets - in a real app, this would come from state/context
const TICKETS = [
  {
    id: '1',
    eventId: '1',
    titulo: 'The Developers Life Weekend',
    data: 'Sáb, 14 Mar • 09:00',
    local: 'Centro de Convenções - Curitiba, PR',
    imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRw5drOCJglv1V9G8aCImU84eKAXp3I5MnEbg&s',
    codigo: 'TKT-2026-A1B2',
  },
  {
    id: '2',
    eventId: '2',
    titulo: 'Dev PR na estrada',
    data: 'Qua, 25 Mar • 19:00',
    local: 'Unipar',
    imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZgVZ9GK8tFguyneXVZTt8RKMrk8ozHmyrEw&s',
    codigo: 'TKT-2026-C3D4',
  },
  {
    id: '3',
    eventId: '3',
    titulo: 'Latinoware 2026',
    data: 'Sex, 10 Abr • 19:00',
    local: 'Auditório Principal - Campus',
    imagem: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29uZmVyZW5jZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60',
    codigo: 'TKT-2026-E5F6',
  },
];

type TicketProps = {
  item: typeof TICKETS[0];
};

const TicketCard = ({ item }: TicketProps) => (
  <View style={styles.ticketCard}>
    <Image source={{ uri: item.imagem }} style={styles.ticketImage} />
    <View style={styles.ticketInfo}>
      <Text style={styles.ticketTitle} numberOfLines={2}>{item.titulo}</Text>
      <Text style={styles.ticketDate}>{item.data}</Text>
      <Text style={styles.ticketLocation}>{item.local}</Text>
      <View style={styles.codeContainer}>
        <Text style={styles.codeLabel}>Código do Bilhete</Text>
        <Text style={styles.ticketCode}>{item.codigo}</Text>
      </View>
    </View>
  </View>
);

export default function TicketsScreen() {
  const totalTickets = TICKETS.length;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Meus Bilhetes</Text>
        <Text style={styles.ticketCount}>{totalTickets} bilhetes</Text>
      </View>

      {/* Tickets List */}
      <FlatList
        data={TICKETS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TicketCard item={item} />}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: theme.colors.background,
  },
  header: {
    padding: theme.spacing.medium,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.textSecondary,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.textPrimary,
  },
  subtitle: {
    marginTop: theme.spacing.small,
    fontSize: 16,
    color: theme.colors.textSecondary,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.large,
  },
  emptyText: {
    fontSize: 18,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  listContent: {
    padding: theme.spacing.medium,
    paddingBottom: theme.spacing.xlarge,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.medium,
    marginBottom: theme.spacing.medium,
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    width: 100,
    height: 100,
  },
  details: {
    flex: 1,
    padding: theme.spacing.medium,
    justifyContent: 'space-between',
  },
  titleCard: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.medium,
    lineHeight: 22,
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.medium,
  },
  metaIcon: {
    fontSize: 14,
    marginRight: theme.spacing.small,
    width: 20,
  },
  metaText: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    flex: 1,
    lineHeight: 18,
  },
  codeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: theme.spacing.medium,
    paddingTop: theme.spacing.medium,
    borderTopWidth: 1,
    borderTopColor: theme.colors.textSecondary,
  },
  codeIcon: {
    fontSize: 14,
    marginRight: theme.spacing.small,
    width: 20,
  },
  codeText: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.primary,
    letterSpacing: 0.5,
    fontFamily: 'monospace',
  },
});

    backgroundColor: COLORS.background,
  },
  header: {
    padding: 20,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    ...TYPOGRAPHY.h2,
  },
  ticketCount: {
    ...TYPOGRAPHY.bodySecondary,
  },
  listContainer: {
    padding: 20,
  },
  ticketCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  ticketImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 15,
  },
  ticketInfo: {
    flex: 1,
  },
  ticketTitle: {
    ...TYPOGRAPHY.h3,
    marginBottom: 4,
  },
  ticketDate: {
    ...TYPOGRAPHY.caption,
    color: COLORS.accent,
    fontWeight: '600',
    marginBottom: 2,
  },
  ticketLocation: {
    ...TYPOGRAPHY.caption,
    marginBottom: 10,
  },
  codeContainer: {
    backgroundColor: COLORS.background,
    padding: 10,
    borderRadius: 8,
  },
  codeLabel: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    marginBottom: 4,
  },
  ticketCode: {
    ...TYPOGRAPHY.body,
    fontWeight: '600',
    color: COLORS.primary,
    fontFamily: 'monospace',
  },
});
