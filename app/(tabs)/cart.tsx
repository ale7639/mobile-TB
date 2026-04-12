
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

import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome } from '@expo/vector-icons';
import { COLORS, TYPOGRAPHY } from '../constants/theme';

// Mock data for cart items - in a real app, this would come from state/context
const CART_ITEMS = [
  {
    id: '1',
    eventId: '1',
    titulo: 'The Developers Life Weekend',
    data: 'Sáb, 14 Mar • 09:00',
    local: 'Centro de Convenções - Curitiba, PR',
    preco: 'R$ 150,00',
    imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRw5drOCJglv1V9G8aCImU84eKAXp3I5MnEbg&s',
    quantidade: 2,
  },
  {
    id: '2',
    eventId: '2',
    titulo: 'Dev PR na estrada',
    data: 'Qua, 25 Mar • 19:00',
    local: 'Unipar',
    preco: 'Gratuito para aluno unialfa',
    imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZgVZ9GK8tFguyneXVZTt8RKMrk8ozHmyrEw&s',
    quantidade: 1,
  },
];

type CartItemProps = {
  item: typeof CART_ITEMS[0];
  onRemove: (id: string) => void;
};

const CartItem = ({ item, onRemove }: CartItemProps) => (
  <View style={styles.cartItem}>
    <Image source={{ uri: item.imagem }} style={styles.itemImage} />
    <View style={styles.itemInfo}>
      <Text style={styles.itemTitle} numberOfLines={2}>{item.titulo}</Text>
      <Text style={styles.itemDate}>{item.data}</Text>
      <Text style={styles.itemLocation}>{item.local}</Text>
      <Text style={styles.itemPrice}>{item.preco}</Text>
    </View>
    <TouchableOpacity
      style={styles.removeButton}
      onPress={() => onRemove(item.id)}
    >
      <FontAwesome name="trash" size={20} color={COLORS.error} />
    </TouchableOpacity>
  </View>
);

export default function CartScreen() {
  const totalItems = CART_ITEMS.reduce((sum, item) => sum + item.quantidade, 0);
  const totalPrice = 'R$ 300,00'; // Mock calculation

  const handleRemoveItem = (id: string) => {
    // In a real app, update state to remove item
    console.log('Remove item:', id);
  };

  const handleFinalizePurchase = () => {
    // In a real app, navigate to checkout
    console.log('Finalize purchase');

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

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Meu Carrinho</Text>
        <Text style={styles.itemCount}>{totalItems} itens</Text>
      </View>

      {/* Cart Items */}
      <FlatList
        data={CART_ITEMS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CartItem item={item} onRemove={handleRemoveItem} />
        )}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      {/* Total Summary */}
      <View style={styles.totalContainer}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalPrice}>{totalPrice}</Text>
      </View>

      {/* Action Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.finalizeButton} onPress={handleFinalizePurchase}>
          <Text style={styles.finalizeButtonText}>Finalizar Compra</Text>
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
  itemCount: {
    ...TYPOGRAPHY.bodySecondary,
  },
  listContainer: {
    padding: 20,
  },
  cartItem: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 15,
  },
  itemInfo: {
    flex: 1,
  },
  itemTitle: {
    ...TYPOGRAPHY.h3,
    marginBottom: 4,
  },
  itemDate: {
    ...TYPOGRAPHY.caption,
    color: COLORS.accent,
    fontWeight: '600',
    marginBottom: 2,
  },
  itemLocation: {
    ...TYPOGRAPHY.caption,
    marginBottom: 4,
  },
  itemPrice: {
    ...TYPOGRAPHY.body,
    fontWeight: '600',
    color: COLORS.primary,
  },
  removeButton: {
    padding: 10,
  },
  totalContainer: {
    backgroundColor: COLORS.surface,
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    ...TYPOGRAPHY.h3,
  },
  totalPrice: {
    ...TYPOGRAPHY.h2,
    color: COLORS.primary,
  },
  buttonContainer: {
    padding: 20,
    backgroundColor: COLORS.surface,
  },
  finalizeButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  finalizeButtonText: {
    ...TYPOGRAPHY.button,

  },
});