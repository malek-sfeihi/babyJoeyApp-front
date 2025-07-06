import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, FlatList } from 'react-native';

const DATA = [
  { id: '1', title: 'Liste des Parents', icon: require('./groups.png'), screen: 'ListParent' },
  { id: '2', title: 'Liste des Enfants', icon: require('./admin.png'), screen: 'ListEnfant' },
  { id: '3', title: 'Liste des Médecins', icon: require('./doctor.png'), screen: 'ListMedcin' },
  { id: '4', title: 'Liste des Enseignants', icon: require('./employee-card.png'), screen: 'ListEnsiengant' },
];

const Item = ({ title, icon, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={onPress}>
    <Image source={icon} style={styles.image} />
    <Text style={styles.title}>{title}</Text>
  </TouchableOpacity>
);

const Compte = ({ navigation }) => {
  return (
    <View style={styles.main}>
      <FlatList
        key={'flatlist-1'} // ✅ Force un nouveau rendu quand numColumns change
        data={DATA}
        renderItem={({ item }) => (
          <Item
            title={item.title}
            icon={item.icon}
            onPress={() => navigation.navigate(item.screen)}
          />
        )}
        keyExtractor={item => item.id}
        numColumns={1} // ✅ 1 colonne = affichage vertical
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

export default Compte;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: '#f4f6fa',
    padding: 10,
  },
  list: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 15,
    alignItems: 'center',
    padding: 20,
    marginBottom: 15,
    width: '100%',
    flexDirection: 'row',
    gap: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
});
