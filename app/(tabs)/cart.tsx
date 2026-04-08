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