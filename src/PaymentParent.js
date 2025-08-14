import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Card } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';

// 🔔 Gérer l'affichage des notifications (réception)
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const PaymentParent = () => {
  const [factures, setFactures] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [parentId, setParentId] = useState(null);

  useEffect(() => {
    const waitAndFetch = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      try {
        const id = await AsyncStorage.getItem('userId');
        console.log('ID stocké AsyncStorage :', id);
        if (id !== null) {
          const numericId = parseInt(id, 10);
          setParentId(numericId);
          fetchFactures(numericId);
        } else {
          console.error('ID du parent introuvable');
        }
      } catch (error) {
        console.error('Erreur AsyncStorage:', error);
      }
    };

    waitAndFetch();

    // 🔔 Réception de notifications (affichage immédiat)
    const notificationListener = Notifications.addNotificationReceivedListener((notification) => {
      console.log("📬 Notification reçue :", notification);
      alert("📄 " + notification.request.content.body);
    });

    // 🔘 Si utilisateur clique sur la notification (optionnel)
    const responseListener = Notifications.addNotificationResponseReceivedListener((response) => {
      console.log("👆 Notification cliquée :", response);
    });

    return () => {
      Notifications.removeNotificationSubscription(notificationListener);
      Notifications.removeNotificationSubscription(responseListener);
    };
  }, []);

  const fetchFactures = async (id) => {
    try {
      setRefreshing(true);
      const response = await fetch(`http://192.168.1.20:8080/api/factureP/${id}`);
      const data = await response.json();
      setFactures(data);
    } catch (error) {
      console.error('Erreur lors de la récupération des factures', error);
    } finally {
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    if (parentId) {
      fetchFactures(parentId);
    }
  };

  return (
    <ScrollView
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <View style={styles.container}>
        <Text style={styles.title}>Mes factures</Text>

        {factures.length === 0 && !refreshing && (
          <Text style={styles.emptyText}>Aucune facture trouvée.</Text>
        )}

        {factures.map((facture, index) => (
          <TouchableOpacity key={facture.id || index}>
            <Card style={styles.card}>
              <View style={{ margin: 10 }}>
                <Text style={styles.label}>
                  Statut : <Text style={styles.value}>{facture.status}</Text>
                </Text>
                <Text style={styles.label}>
                  Date : <Text style={styles.value}>{facture.date}</Text>
                </Text>
                <Text style={styles.label}>
                  Montant : <Text style={styles.value}>{facture.monthlyAmount} DT</Text>
                </Text>
                <Text style={styles.label}>
                  Contenu : <Text style={styles.value}>{facture.contenu}</Text>
                </Text>
              </View>
            </Card>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

export default PaymentParent;
const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor: "#FFFCF7", // beige clair très doux
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    color: "#F97316", // orange doux (tailwind orange-500)
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: "#FFF7ED", // beige-orange très léger
    marginBottom: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#FCD34D", // jaune doux, donne chaleur
    padding: 16,
  },
  label: {
    fontSize: 15,
    color: "#7C2D12", // marron/orange foncé
    fontWeight: '600',
    marginBottom: 4,
  },
  value: {
    fontWeight: 'normal',
    color: "#4B5563", // gris foncé moderne
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 30,
    fontSize: 15,
    color: "#A8A29E", // gris doux
    fontStyle: "italic",
  },
});
