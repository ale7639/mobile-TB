import { FlatList, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { DADOS_EVENTOS } from '../../mocks/event';
import { Event } from '../../types/event';
import { FontAwesome } from '@expo/vector-icons';

import { theme } from '../../constants/theme';
import { useRouter } from 'expo-router';
import { COLORS, TYPOGRAPHY } from '../constants/theme';

type RenderizarEventoProps = {
  item: Event;
}

const renderizarEvento = ({ item }: RenderizarEventoProps) => {
  const router = useRouter();


  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/event-details?id=${item.id}`)}
    >
      <Image source={{ uri: item.imagem }} style={styles.imagemCapa} />

  const handleEventPress = () => {
    router.push(`/event/${item.id}`);
  };

  const handleBuyPress = () => {
    router.push(`/event/${item.id}`);
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handleEventPress}>
      <Image source={{ uri: item.imagem }} style={styles.imagemCapa} />
      

      <View style={styles.infoContainer}>
        <Text style={styles.dataTexto}>{item.data}</Text>
        <Text style={styles.tituloTexto} numberOfLines={2}>{item.titulo}</Text>
        <Text style={styles.localTexto}>{item.local}</Text>

        <Text style={styles.precoTexto}>{item.preco}</Text>

        
        <View style={styles.rodapeCard}>
          <Text style={styles.precoTexto}>{item.preco}</Text>
          <TouchableOpacity style={styles.botaoComprar} onPress={handleBuyPress}>
            <FontAwesome name="shopping-cart" size={24} color="white" />
            <Text style={styles.textoBotao}>Comprar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Cabeçalho */}
      <View style={styles.header}>
        <Text style={styles.headerTitulo}>Descubra Eventos</Text>
        <TextInput
          style={styles.inputBusca}
          placeholder="Buscar eventos, shows, cursos..."
          placeholderTextColor={theme.colors.textSecondary}
        />
      </View>

      {/* Lista de Eventos */}
      <FlatList
        data={DADOS_EVENTOS} // O array de dados
        keyExtractor={(item) => item.id} // Como o React identifica cada item unicamente
        renderItem={renderizarEvento} // O componente que será desenhado para cada item
        contentContainerStyle={styles.listaContainer} // Estilo do container da lista
        showsVerticalScrollIndicator={false} // Esconde a barra de rolagem nativa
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
  headerTitulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.medium,
  },
  inputBusca: {
    backgroundColor: theme.colors.background,
    paddingHorizontal: theme.spacing.medium,
    paddingVertical: theme.spacing.medium,
    borderRadius: theme.borderRadius.medium,
    fontSize: 16,
    color: theme.colors.textPrimary,

    backgroundColor: COLORS.background,
  },
  header: {
    padding: 20,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitulo: {
    ...TYPOGRAPHY.h2,
    marginBottom: 15,
  },
  inputBusca: {
    backgroundColor: COLORS.background,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 8,
    fontSize: 16,
    color: COLORS.textPrimary,
    borderWidth: 1,
    borderColor: COLORS.border,

  },
  listaContainer: {
    padding: theme.spacing.medium,
    paddingBottom: theme.spacing.xlarge,
  },
  card: {

    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.medium,
    marginBottom: theme.spacing.medium,
    overflow: 'hidden',
    flexDirection: 'row',

    backgroundColor: COLORS.surface,
    borderRadius: 12,
    marginBottom: 20,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,

  },
  imagemCapa: {
    width: 120,
    height: 120,
  },
  infoContainer: {
    flex: 1,
    padding: theme.spacing.medium,
  },
  dataTexto: {

    color: theme.colors.accent,

    color: COLORS.accent,

    fontWeight: '700',
    fontSize: 14,
    marginBottom: theme.spacing.small,
    textTransform: 'uppercase',
  },
  tituloTexto: {

    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.small,
  },
  localTexto: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.small,

    ...TYPOGRAPHY.h3,
    marginBottom: 8,
  },
  localTexto: {
    ...TYPOGRAPHY.caption,
    marginBottom: 15,
  },
  rodapeCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 5,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 15,

  },
  precoTexto: {
    ...TYPOGRAPHY.body,
    fontWeight: 'bold',

    color: theme.colors.primary,
    color: COLORS.primary,
  },
  botaoComprar: {
    backgroundColor: COLORS.primary,
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 6,
    flexDirection: "row",
    alignItems: "center",
    gap: 8
  },
  textoBotao: {
    color: COLORS.surface,
    fontWeight: 'bold',
    fontSize: 14,
  },
});