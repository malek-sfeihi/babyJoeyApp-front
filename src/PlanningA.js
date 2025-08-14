import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  ScrollView,
  RefreshControl
} from 'react-native';
import { Feather, MaterialIcons } from '@expo/vector-icons';

const PlanningA = ({ navigation }) => {
  const [Data, setData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [currentDate, setCurrentDate] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectionMode, setSelectionMode] = useState(false);

  useEffect(() => {
    const now = new Date();
    setCurrentDate(
      `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()} ${now.getHours()}:${now.getMinutes()}`
    );
  }, []);

  const wait = (timeout) => new Promise(resolve => setTimeout(resolve, timeout));

  const fetchData = async () => {
    try {
      const res = await fetch('http://192.168.1.20:8080/api/plannings');
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error(err);
    }
    setRefreshing(false);
  };

const toggleSelection = (id) => {
  if (selectedItems.includes(id)) {
    setSelectedItems(selectedItems.filter(item => item !== id));
  } else {
    setSelectedItems([...selectedItems, id]);
  }
  
  if (!selectionMode) {
    setSelectionMode(true);
  }
};

const deleteSelectedItems = async () => {
  try {
    for (const id of selectedItems) {
      await fetch('http://192.168.1.20:8080/api/deleteplanning/' + id, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      });
    }
    
    const updatedData = Data.filter(item => !selectedItems.includes(item.id));
    setData(updatedData);
    setSelectedItems([]);
    setSelectionMode(false);
    alert(`${selectedItems.length} planning(s) supprimé(s)`);
    setRefreshing(true);
    wait(100).then(() => setRefreshing(false));
  } catch (err) {
    console.error(err);
  }
};

const cancelSelection = () => {
  setSelectedItems([]);
  setSelectionMode(false);
};

  // Fonction pour déterminer la couleur du nom basée sur le genre (optionnel)
  const getNameColor = (index) => {
    const colors = ['#E91E63', '#9C27B0', '#4CAF50', '#FF9800', '#2196F3'];
    return colors[index % colors.length];
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={fetchData} />
      }
    >
      <View style={styles.header}>
        <View style={styles.dateContainer}>
          <Feather name="calendar" size={16} color="#2563EB" />
          <Text style={styles.dateText}>{currentDate}</Text>
        </View>
        <TouchableOpacity 
          style={styles.addButton} 
          onPress={() => navigation.navigate('ListEnfantPlannig')}
        >
          <Text style={styles.addButtonText}>+ Ajouter un planning</Text>
        </TouchableOpacity>
        {selectionMode && (
  <View style={styles.selectionActions}>
    <TouchableOpacity style={styles.cancelButton} onPress={cancelSelection}>
      <Text style={styles.cancelButtonText}>Annuler</Text>
    </TouchableOpacity>
    <TouchableOpacity 
      style={[styles.deleteButton, selectedItems.length === 0 && styles.disabledButton]} 
      onPress={deleteSelectedItems}
      disabled={selectedItems.length === 0}
    >
      <Text style={styles.deleteButtonText}>
        Supprimer ({selectedItems.length})
      </Text>
    </TouchableOpacity>
  </View>
)}
      </View>

      <View style={styles.listContainer}>
        {Data.map((l, i) => (
          <TouchableOpacity
            key={i}
            style={[
              styles.planningItem,
              selectedItems.includes(l.id) && styles.selectedItem
            ]}
            onPress={() => selectionMode ? toggleSelection(l.id) : navigation.navigate('UpdatePlanning', { paramKey: l })}
            onLongPress={() => toggleSelection(l.id)}
          >
            {/* Photo de profil */}
            <View style={styles.avatarContainer}>
              <Image source={{ uri: l.imageEnfant }} style={styles.avatar} />
              {selectionMode && (
  <View style={styles.checkbox}>
    <MaterialIcons 
      name={selectedItems.includes(l.id) ? "check-circle" : "radio-button-unchecked"} 
      size={24} 
      color={selectedItems.includes(l.id) ? "#4CAF50" : "#CCCCCC"} 
    />
  </View>
)}
            </View>

            {/* Nom de l'enfant */}
            <View style={styles.nameContainer}>
              <Text style={[styles.childName, { color: getNameColor(i) }]}>
                {l.prenomEnfant}
              </Text>
            </View>

            {/* Badges d'horaires */}
            <View style={styles.timeContainer}>
              <View style={styles.timeBadge}>
                <Text style={styles.timeNumber}>
                  {l.dateariveplanning}
                </Text>
                <Text style={styles.timeLabel}>Arrival</Text>
              </View>
              
              <View style={[styles.timeBadge, styles.departureBadge]}>
                <Text style={styles.timeNumber}>
                  {l.datedepartplanning}
                </Text>
                <Text style={styles.timeLabel}>Departure</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

export default PlanningA;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    marginBottom: 15,
  },
  dateText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 6,
  },
  addButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  planningItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    paddingVertical: 20,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#F0F0F0',
  },
  deleteIcon: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  nameContainer: {
    flex: 1,
    marginLeft: 20,
  },
  childName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeBadge: {
    backgroundColor: '#FF8A50',
    borderRadius: 25,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginLeft: 8,
    minWidth: 60,
    alignItems: 'center',
  },
  departureBadge: {
    backgroundColor: '#FFB366',
  },
  timeNumber: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  timeLabel: {
    color: '#FFFFFF',
    fontSize: 8,
    marginTop: 2,
    opacity: 0.9,
  },
  selectedItem: {
  backgroundColor: '#E3F2FD',
  borderColor: '#2196F3',
  borderWidth: 2,
},
checkbox: {
  position: 'absolute',
  top: -5,
  right: -5,
  backgroundColor: '#FFFFFF',
  borderRadius: 12,
  width: 24,
  height: 24,
  alignItems: 'center',
  justifyContent: 'center',
  shadowColor: '#000',
  shadowOffset: {
    width: 0,
    height: 1,
  },
  shadowOpacity: 0.2,
  shadowRadius: 2,
  elevation: 2,
},
selectionActions: {
  flexDirection: 'row',
  marginTop: 10,
  gap: 10,
},
cancelButton: {
  flex: 1,
  backgroundColor: '#6B7280',
  paddingVertical: 12,
  borderRadius: 12,
  alignItems: 'center',
},
cancelButtonText: {
  color: '#FFF',
  fontWeight: 'bold',
  fontSize: 16,
},
deleteButton: {
  flex: 1,
  backgroundColor: '#EF4444',
  paddingVertical: 12,
  borderRadius: 12,
  alignItems: 'center',
},
disabledButton: {
  backgroundColor: '#CCCCCC',
},
deleteButtonText: {
  color: '#FFF',
  fontWeight: 'bold',
  fontSize: 16,
},
});