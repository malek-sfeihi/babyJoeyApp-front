
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  RefreshControl,
} from "react-native";
import { Feather, MaterialIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

const MessagingScreen = ({ navigation }) => {
  const [conversations, setConversations] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [userInfo, setUserInfo] = useState({ id: null, name: "", role: "" });

  useEffect(() => {
    (async () => {
      const id = await AsyncStorage.getItem("userId");
      const name = await AsyncStorage.getItem("username");
      const role = await AsyncStorage.getItem("userRole");
      setUserInfo({ id, name, role });
    })();
  }, []);

  useEffect(() => {
    if (userInfo.id) fetchConversations();
  }, [userInfo]);

  const fetchConversations = async () => {
    setRefreshing(true);
    try {
      const endpoint =
        userInfo.role === "ROLE_PARENT"
          ? `http://192.168.1.20:8080/api/messaging/conversations/parent/${userInfo.id}`
          : `http://192.168.1.20:8080/api/messaging/conversations/staff/${userInfo.id}`;

      const response = await fetch(endpoint);
      const data = await response.json();
      setConversations(data);
    } catch (err) {
      console.error("Erreur fetch:", err);
    } finally {
      setRefreshing(false);
    }
  };

  const openConversation = (conversation) => {
    navigation.navigate("ChatConversation", {
      conversationId: conversation.id,
      conversationData: conversation,
      userInfo,
    });
  };

  const filtered = conversations.filter((conv) =>
    [conv.parentName, conv.staffName, conv.lastMessage]
      .join(" ")
      .toLowerCase()
      .includes(searchText.toLowerCase())
  );

  const renderItem = ({ item }) => {
    const isParent = userInfo.role === "ROLE_PARENT";
    const name = isParent ? item.staffName : item.parentName;
    const last = item.lastMessage || "Aucun message";

    return (
      <TouchableOpacity style={styles.card} onPress={() => openConversation(item)}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>{name?.[0]?.toUpperCase()}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.nameText}>{name}</Text>
          <Text numberOfLines={1} style={styles.messageText}>{last}</Text>
        </View>
        {item.unreadCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{item.unreadCount > 9 ? "9+" : item.unreadCount}</Text>
          </View>
        )}
        <MaterialIcons name="chevron-right" size={24} color="#ccc" />
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.title}>📨 Nouvelles conversations</Text>
        <Feather name="plus-circle" size={24} color="#5678FF" onPress={() => navigation.navigate("SelectStaff", { userInfo })} />
      </View>

      <View style={styles.searchBox}>
        <Feather name="search" size={16} color="#888" />
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher..."
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={fetchConversations} />}
        ListEmptyComponent={<Text style={styles.empty}>Aucune conversation</Text>}
        contentContainerStyle={{ flexGrow: 1 }}
      />
    </View>
  );
};

export default MessagingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
    paddingHorizontal: 16,
  },
  topBar: {
    paddingTop: 50,
    paddingBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#eee",
  },
  searchInput: {
    marginLeft: 8,
    flex: 1,
    fontSize: 15,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    padding: 12,
    marginBottom: 10,
    borderRadius: 16,
    elevation: 2,
  },
  avatarCircle: {
    backgroundColor: "#5678FF",
    width: 45,
    height: 45,
    borderRadius: 22.5,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  avatarText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
  },
  nameText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  messageText: {
    fontSize: 14,
    color: "#666",
  },
  badge: {
    backgroundColor: "#FF6B6B",
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 6,
  },
  badgeText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
  empty: {
    textAlign: "center",
    color: "#aaa",
    marginTop: 40,
    fontSize: 16,
  },
});
