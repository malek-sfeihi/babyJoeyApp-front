"use client"

import { useState, useEffect } from "react"
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from "react-native"
import { MaterialIcons } from "@expo/vector-icons"

const SelectStaff = ({ route, navigation }) => {
  const { userInfo } = route.params
  const [staffList, setStaffList] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchStaffList()
  }, [])

  const fetchStaffList = async () => {
    setLoading(true)
    try {
      // Récupérer la liste des enseignants et admins
      const response = await fetch("http://192.168.1.17:8080/api/users")
      if (response.ok) {
        const data = await response.json()
        setStaffList(data)
      } else {
        throw new Error("Erreur lors du chargement du personnel")
      }
    } catch (error) {
      console.error("Erreur:", error)
      Alert.alert("Erreur", "Impossible de charger la liste du personnel")
    } finally {
      setLoading(false)
    }
  }

  const startConversation = async (staff) => {
    try {
      console.log("=== Création de conversation ===")
      console.log("Staff sélectionné:", staff)
      console.log("UserInfo:", userInfo)

      // CORRECTION: Extraire le nom du rôle correctement
      const staffRole = staff.roles && staff.roles.length > 0 ? staff.roles[0].name : "UNKNOWN"

      const conversationData = {
        parentId: Number.parseInt(userInfo.id),
        staffId: staff.id,
        parentName: userInfo.name,
        staffName: staff.username,
        staffRole: staffRole, // Maintenant c'est une String
      }

      console.log("Données de conversation à envoyer:", conversationData)

      const response = await fetch("http://192.168.1.17:8080/api/messaging/conversation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(conversationData),
      })

      console.log("Statut de la réponse:", response.status)

      if (response.ok) {
        const conversation = await response.json()
        console.log("Conversation créée:", conversation)

        navigation.replace("ChatConversation", {
          conversationId: conversation.id,
          conversationData: conversation,
          userInfo: userInfo,
        })
      } else {
        const errorText = await response.text()
        console.error("Erreur de réponse:", errorText)
        throw new Error("Erreur lors de la création de la conversation")
      }
    } catch (error) {
      console.error("Erreur complète:", error)
      Alert.alert("Erreur", "Impossible de créer la conversation: " + error.message)
    }
  }

  const getStaffIcon = (roles) => {
    if (!roles || roles.length === 0) return "person"

    const roleNames = roles.map((role) => role.name || role)

    if (roleNames.includes("ROLE_ADMIN")) {
      return "admin-panel-settings"
    } else if (roleNames.includes("ROLE_ENSEIGNANT")) {
      return "school"
    } else if (roleNames.includes("ROLE_DOCTEUR")) {
      return "local-hospital"
    }
    return "person"
  }

  const getStaffRole = (roles) => {
    if (!roles || roles.length === 0) return "Personnel"

    const roleNames = roles.map((role) => role.name || role)

    if (roleNames.includes("ROLE_ADMIN")) {
      return "Administrateur"
    } else if (roleNames.includes("ROLE_ENSEIGNANT")) {
      return "Enseignant"
    } else if (roleNames.includes("ROLE_DOCTEUR")) {
      return "Docteur"
    }
    return "Personnel"
  }

  const renderStaffItem = ({ item }) => (
    <TouchableOpacity style={styles.staffItem} onPress={() => startConversation(item)}>
      <View style={styles.staffIcon}>
        <MaterialIcons name={getStaffIcon(item.roles)} size={24} color="#5678FF" />
      </View>

      <View style={styles.staffInfo}>
        <Text style={styles.staffName}>{item.username}</Text>
        <Text style={styles.staffRole}>{getStaffRole(item.roles)}</Text>
        {/* Debug info - à supprimer plus tard */}
        <Text style={styles.debugText}>ID: {item.id}</Text>
      </View>

      <MaterialIcons name="chevron-right" size={24} color="#ccc" />
    </TouchableOpacity>
  )

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Sélectionner un membre du personnel</Text>
        <Text style={styles.headerSubtitle}>Choisissez avec qui vous souhaitez discuter</Text>
      </View>

      <FlatList
        data={staffList}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderStaffItem}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialIcons name="people-outline" size={64} color="#ccc" />
            <Text style={styles.emptyText}>Aucun membre du personnel disponible</Text>
          </View>
        }
        contentContainerStyle={staffList.length === 0 && styles.emptyList}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    backgroundColor: "white",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#666",
  },
  staffItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 4,
    borderRadius: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  staffIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#f0f4ff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  staffInfo: {
    flex: 1,
  },
  staffName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  staffRole: {
    fontSize: 14,
    color: "#5678FF",
  },
  debugText: {
    fontSize: 12,
    color: "#999",
    marginTop: 2,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 50,
  },
  emptyList: {
    flexGrow: 1,
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
    marginTop: 16,
  },
})

export default SelectStaff
