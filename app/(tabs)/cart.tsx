import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useCart } from '../../contexts/CartContext';
import { theme } from '../../constants/theme';

export default function CartScreen() {
  const router = useRouter();
  const { items, removeFromCart, purchaseCart, getTotal, getItemCount } = useCart();

  const total = getTotal();
  const itemCount = getItemCount();

  const handleCheckout = () => {
    purchaseCart();
    router.push('/tickets');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Meu Carrinho</Text>
        <Text style={styles.itemCount}>{itemCount} {itemCount === 1 ? 'item' : 'itens'}</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        {items.length === 0 ? (
          <View style={styles.emptyContainer}>
            <FontAwesome name="shopping-cart" size={64} color={theme.colors.textSecondary} />
            <Text style={styles.emptyText}>Seu carrinho está vazio</Text>
          </View>
        ) : (
          items.map((item) => (
            <View key={item.event.id} style={styles.itemCard}>
              <View style={styles.imageContainer}>
                <Image source={{ uri: item.event.imagem }} style={styles.itemImage} />
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => removeFromCart(item.event.id)}
                >
                  <FontAwesome name="trash" size={20} color={theme.colors.textSecondary} />
                </TouchableOpacity>
              </View>
              <View style={styles.itemDetails}>
                <Text style={styles.itemTitle}>{item.event.titulo}</Text>
                <Text style={styles.itemDate}>{item.event.data}</Text>
                <Text style={styles.itemLocation}>{item.event.local}</Text>
                <Text style={styles.itemPrice}>{item.event.preco}</Text>
                <Text style={styles.itemQuantity}>Quantidade: {item.quantity}</Text>
              </View>
            </View>
          ))
        )}
      </ScrollView>

      {items.length > 0 && (
        <View style={styles.footer}>
          <View style={styles.totalContainer}>
            <Text style={styles.totalLabel}>Total:</Text>
            <Text style={styles.totalValue}>R$ {total.toFixed(2).replace('.', ',')}</Text>
          </View>
          <TouchableOpacity style={styles.checkoutButton} onPress={handleCheckout}>
            <Text style={styles.checkoutButtonText}>Finalizar Compra</Text>
          </TouchableOpacity>
        </View>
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
  itemCount: {
    fontSize: 16,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.small,
  },
  scrollView: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: theme.spacing.xlarge,
  },
  emptyText: {
    fontSize: 18,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.medium,
  },
  itemCard: {
    backgroundColor: theme.colors.surface,
    margin: theme.spacing.medium,
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.medium,
    alignItems: 'center',
  },
  imageContainer: {
    position: 'relative',
  },
  itemImage: {
    width: 100,
    height: 100,
    borderRadius: theme.borderRadius.medium,
    marginBottom: theme.spacing.medium,
  },
  removeButton: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.small,
    padding: theme.spacing.small,
  },
  itemDetails: {
    alignItems: 'center',
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.textPrimary,
    textAlign: 'center',
  },
  itemDate: {
    fontSize: 14,
    color: theme.colors.accent,
    marginTop: theme.spacing.small,
    textAlign: 'center',
  },
  itemLocation: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginTop: theme.spacing.small,
    textAlign: 'center',
  },
  itemQuantity: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  footer: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.medium,
    borderTopWidth: 1,
    borderTopColor: theme.colors.textSecondary,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.medium,
  },
  totalLabel: {
    fontSize: 18,
    color: theme.colors.textPrimary,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  checkoutButton: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.medium,
    borderRadius: theme.borderRadius.medium,
    alignItems: 'center',
  },
  checkoutButtonText: {
    color: theme.colors.surface,
    fontSize: 18,
    fontWeight: 'bold',
  },
});