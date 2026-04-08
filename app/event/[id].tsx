import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome } from '@expo/vector-icons';
import { COLORS, TYPOGRAPHY } from '../constants/theme';
import { DADOS_EVENTOS } from '../../mocks/event';

export default function EventDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  // Find the event by id - in a real app, this would be fetched
  const event = DADOS_EVENTOS.find(e => e.id === id) || DADOS_EVENTOS[0];

  const handleBackPress = () => {
    router.back();
  };

  const handleBuyTicket = () => {
    // In a real app, add to cart or navigate to cart
    console.log('Buy ticket for event:', event.id);
    router.push('/cart');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
            <FontAwesome name="arrow-left" size={20} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle} numberOfLines={1}>{event.titulo}</Text>
        </View>

        {/* Event Image */}
        <Image source={{ uri: event.imagem }} style={styles.eventImage} />

        {/* Event Title */}
        <View style={styles.titleContainer}>
          <Text style={styles.eventTitle}>{event.titulo}</Text>
        </View>

        {/* Quick Info */}
        <View style={styles.quickInfoContainer}>
          <View style={styles.infoItem}>
            <FontAwesome name="calendar" size={16} color={COLORS.accent} />
            <Text style={styles.infoText}>{event.data}</Text>
          </View>
          <View style={styles.infoItem}>
            <FontAwesome name="map-marker" size={16} color={COLORS.accent} />
            <Text style={styles.infoText}>{event.local}</Text>
          </View>
        </View>

        {/* Description */}
        <View style={styles.descriptionContainer}>
          <Text style={styles.sectionTitle}>Sobre o evento</Text>
          <Text style={styles.descriptionText}>
            {event.titulo} é um evento incrível que reúne profissionais, estudantes e entusiastas da tecnologia.
            Durante o evento, você terá a oportunidade de participar de palestras, workshops e networking com
            especialistas da área. Venha conhecer as últimas tendências, compartilhar conhecimentos e se conectar
            com a comunidade tech local. Não perca essa chance de expandir seu network e aprender com os melhores!
            O evento conta com coffee breaks, certificado de participação e muito mais. Prepare-se para uma
            experiência enriquecedora e inspiradora.
          </Text>
        </View>
      </ScrollView>

      {/* Action Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.buyButton} onPress={handleBuyTicket}>
          <Text style={styles.buyButtonText}>Garantir Ingresso</Text>
          <Text style={styles.priceText}>{event.preco}</Text>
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
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backButton: {
    padding: 8,
    marginRight: 15,
  },
  headerTitle: {
    ...TYPOGRAPHY.h3,
    flex: 1,
  },
  eventImage: {
    width: '100%',
    height: 250,
  },
  titleContainer: {
    padding: 20,
    backgroundColor: COLORS.surface,
  },
  eventTitle: {
    ...TYPOGRAPHY.h1,
  },
  quickInfoContainer: {
    backgroundColor: COLORS.surface,
    marginTop: 10,
    padding: 20,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  infoText: {
    ...TYPOGRAPHY.body,
    marginLeft: 10,
  },
  descriptionContainer: {
    backgroundColor: COLORS.surface,
    marginTop: 10,
    padding: 20,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h2,
    marginBottom: 15,
  },
  descriptionText: {
    ...TYPOGRAPHY.body,
    lineHeight: 26,
  },
  buttonContainer: {
    padding: 20,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  buyButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  buyButtonText: {
    ...TYPOGRAPHY.button,
    marginRight: 10,
  },
  priceText: {
    ...TYPOGRAPHY.button,
    fontWeight: 'bold',
  },
});