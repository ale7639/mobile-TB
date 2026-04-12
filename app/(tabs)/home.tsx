import { FlatList, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { DADOS_EVENTOS } from '../../mocks/event';
import { Event } from '../../types/event';
import { FontAwesome } from '@expo/vector-icons';
import { theme } from '../../constants/theme';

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
      <View style={styles.infoContainer}>
        <Text style={styles.dataTexto}>{item.data}</Text>
        <Text style={styles.tituloTexto} numberOfLines={2}>{item.titulo}</Text>
        <Text style={styles.localTexto}>{item.local}</Text>
        <Text style={styles.precoTexto}>{item.preco}</Text>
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
  },
  precoTexto: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
});