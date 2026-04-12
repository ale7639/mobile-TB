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
