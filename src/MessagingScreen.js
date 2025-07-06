"use client"

import { useState, useEffect } from "react"
import { View, Text, FlatList, TouchableOpacity, StyleSheet, RefreshControl, TextInput, Alert } from "react-native"
import { MaterialIcons, Feather } from "@expo/vector-icons"
import AsyncStorage from "@react-native-async-storage/async-storage"

const MessagingScreen = ({ navigation }) => {
  const [conversations, setConversations] = useState([])
  const [loading, setLoading] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const [searchText, setSearchText] = useState("")
  const [userInfo, setUserInfo] = useState({
    id: null,
    name: "",
    role: "",
  })

  useEffect(() => {
    loadUserInfo()
  }, [])

  useEffect(() => {
    if (userInfo.id) {
      fetchConversations()
    }
  }, [userInfo])

  const loadUserInfo = async () => {
    try {
      const userId = await AsyncStorage.getItem("userId")
      const username = await AsyncStorage.getItem("username")
      const userRole = await AsyncStorage.getItem("userRole")

      setUserInfo({
        id: userId,
        name: username,
        role: userRole,
      })
    } catch (error) {
      console.error("Erreur lors du chargement des infos utilisateur:", error)
    }
  }

  const fetchConversations = async () => {
    if (!userInfo.id) return

    setLoading(true)
    try {
      const endpoint =
        userInfo.role === "ROLE_PARENT"
          ? `http://192.168.1.17:8080/api/messaging/conversations/parent/${userInfo.id}`
          : `http://192.168.1.17:8080/api/messaging/conversations/staff/${userInfo.id}`

      const response = await fetch(endpoint)
      if (response.ok) {
        const data = await response.json()
        setConversations(data)
      } else {
        throw new Error("Erreur lors du chargement des conversations")
      }
    } catch (error) {
      console.error("Erreur:", error)
      Alert.alert("Erreur", "Impossible de charger les conversations")
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  const onRefresh = () => {
    setRefreshing(true)
    fetchConversations()
  }

  const openConversation = (conversation) => {
    navigation.navigate("ChatConversation", {
      conversationId: conversation.id,
      conversationData: conversation,
      userInfo: userInfo,
    })
  }

  const startNewConversation = () => {
    if (userInfo.role === "ROLE_PARENT") {
      navigation.navigate("SelectStaff", { userInfo: userInfo })
    } else {
      Alert.alert("Info", "Les conversations sont initiées par les parents")
    }
  }

  const formatTime = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = Math.abs(now - date)
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays === 1) {
      return "Aujourd'hui"
    } else if (diffDays === 2) {
      return "Hier"
    } else if (diffDays <= 7) {
      return `${diffDays - 1} jours`
    } else {
      return date.toLocaleDateString()
    }
  }

  const filteredConversations = conversations.filter(
    (conv) =>
      conv.parentName?.toLowerCase().includes(searchText.toLowerCase()) ||
      conv.staffName?.toLowerCase().includes(searchText.toLowerCase()) ||
      conv.lastMessage?.toLowerCase().includes(searchText.toLowerCase()),
  )

  const renderConversationItem = ({ item }) => {
    const isParent = userInfo.role === "ROLE_PARENT"
    const otherPersonName = isParent ? item.staffName : item.parentName
    const otherPersonRole = isParent ? item.staffRole : "Parent"

    return (
      <TouchableOpacity style={styles.conversationItem} onPress={() => openConversation(item)}>
        <View style={styles.avatarContainer}>
          <View style={[styles.avatar, { backgroundColor: getAvatarColor(otherPersonName) }]}>
            <Text style={styles.avatarText}>{otherPersonName?.charAt(0).toUpperCase() || "?"}</Text>
          </View>
          {item.unreadCount > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadText}>{item.unreadCount > 9 ? "9+" : item.unreadCount}</Text>
            </View>
          )}
        </View>

        <View style={styles.conversationContent}>
          <View style={styles.conversationHeader}>
            <Text style={styles.personName}>{otherPersonName}</Text>
            <Text style={styles.timeText}>{formatTime(item.lastMessageTime)}</Text>
          </View>

          <Text style={styles.roleText}>{otherPersonRole}</Text>

          <Text style={[styles.lastMessage, item.unreadCount > 0 && styles.unreadMessage]} numberOfLines={2}>
            {item.lastMessage || "Aucun message"}
          </Text>
        </View>

        <MaterialIcons name="chevron-right" size={24} color="#ccc" />
      </TouchableOpacity>
    )
  }

  const getAvatarColor = (name) => {
    const colors = ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7", "#DDA0DD"]
    const index = name ? name.charCodeAt(0) % colors.length : 0
    return colors[index]
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Messages</Text>
        <TouchableOpacity onPress={startNewConversation} style={styles.newMessageButton}>
          <MaterialIcons name="add" size={24} color="#5678FF" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Feather name="search" size={20} color="#666" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher une conversation..."
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      {/* Conversations List */}
      <FlatList
        data={filteredConversations}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderConversationItem}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialIcons name="chat-bubble-outline" size={64} color="#ccc" />
            <Text style={styles.emptyText}>Aucune conversation</Text>
            {userInfo.role === "ROLE_PARENT" && (
              <TouchableOpacity onPress={startNewConversation} style={styles.startChatButton}>
                <Text style={styles.startChatText}>Commencer une conversation</Text>
              </TouchableOpacity>
            )}
          </View>
        }
        contentContainerStyle={filteredConversations.length === 0 && styles.emptyList}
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  newMessageButton: {
    padding: 8,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    margin: 16,
    paddingHorizontal: 12,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
  },
  conversationItem: {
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
  avatarContainer: {
    position: "relative",
    marginRight: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  unreadBadge: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: "#FF4444",
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  unreadText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
  conversationContent: {
    flex: 1,
  },
  conversationHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  personName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  timeText: {
    fontSize: 12,
    color: "#666",
  },
  roleText: {
    fontSize: 12,
    color: "#5678FF",
    marginBottom: 4,
  },
  lastMessage: {
    fontSize: 14,
    color: "#666",
  },
  unreadMessage: {
    fontWeight: "bold",
    color: "#333",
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
    marginBottom: 20,
  },
  startChatButton: {
    backgroundColor: "#5678FF",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  startChatText: {
    color: "white",
    fontWeight: "bold",
  },
})

export default MessagingScreen
