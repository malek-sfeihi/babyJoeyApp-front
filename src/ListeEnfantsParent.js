import React, { useEffect, useState, useContext } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView, StyleSheet } from 'react-native';
import { AuthContext } from './AuthContext';

const ListeEnfantsParent = ({ navigation }) => {
  const [enfants, setEnfants] = useState([]);
  const { userId } = useContext(AuthContext);

  useEffect(() => {
    const fetchEnfants = async () => {
      try {
       // const userId = 18; // test forcé
        if (!userId) return; // sécurité si userId pas encore chargé
        const res = await fetch(`http://192.168.1.20:8080/api/enfantp/${userId}`);
        const data = await res.json();
        setEnfants(data);
      } catch (error) {
        console.error("Erreur lors de la récupération des enfants :", error);
      }
    };
    fetchEnfants();
  }, [userId]); // dépendance sur userId

  return (
    <ScrollView style={{ backgroundColor: '#F9FAFB', padding: 16 }}>
      <Text style={styles.title}>Vos enfants</Text>

      {enfants.map((enfant, index) => (
        <TouchableOpacity
          key={index}
          style={styles.card}
          onPress={() =>
            navigation.navigate("Planning", {
              screen: "PlanningEnfantParent",
              params: { enfant },
            })
          }
        >
        {/*  <Image
            source={{ uri: `http://192.168.1.20:8080/api/images/enfants/${enfant.imageEnfant}` }}
            style={styles.avatar}
          /> */}
          <Image
          source={{ uri: enfant.imageEnfant }}
          style={styles.avatar}
          />

          <View>
            <Text style={styles.name}>{enfant.nom} {enfant.prenon}</Text>
            <Text style={styles.subtitle}>Voir le planning</Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

export default ListeEnfantsParent;

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 14,
    color: '#2563EB',
  },
});
