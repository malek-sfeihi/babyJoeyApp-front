"use client"

import { useState, useEffect, useRef } from "react"
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native"
import { MaterialIcons } from "@expo/vector-icons"

const ChatConversation = ({ route, navigation }) => {
  const { conversationId, conversationData, userInfo } = route.params
  const [messages, setMessages] = useState([])
  const [inputText, setInputText] = useState("")
  const [loading, setLoading] = useState(false)
  const flatListRef = useRef(null)

  useEffect(() => {
    fetchMessages()
    markMessagesAsRead()

    // Configurer le header
    navigation.setOptions({
      title: getOtherPersonName(),
      headerStyle: { backgroundColor: "#5678FF" },
      headerTintColor: "white",
    })
  }, [])

  const getOtherPersonName = () => {
    return userInfo.role === "ROLE_PARENT" ? conversationData.staffName : conversationData.parentName
  }

  const fetchMessages = async () => {
    try {
      const response = await fetch(`http://192.168.1.17:8080/api/messaging/conversation/${conversationId}/messages`)

      if (response.ok) {
        const data = await response.json()
        setMessages(data)
        setTimeout(() => scrollToBottom(), 100)
      }
    } catch (error) {
      console.error("Erreur lors du chargement des messages:", error)
    }
  }

  const markMessagesAsRead = async () => {
    try {
      await fetch(`http://192.168.1.17:8080/api/messaging/conversation/${conversationId}/mark-read/${userInfo.id}`, {
        method: "PUT",
      })
    } catch (error) {
      console.error("Erreur lors du marquage des messages:", error)
    }
  }

  const sendMessage = async () => {
    if (!inputText.trim()) return

    const messageData = {
      parentId: conversationData.parentId,
      staffId: conversationData.staffId,
      parentName: conversationData.parentName,
      staffName: conversationData.staffName,
      staffRole: conversationData.staffRole,
      senderId: Number.parseInt(userInfo.id),
      senderName: userInfo.name,
      senderType: userInfo.role === "ROLE_PARENT" ? "PARENT" : userInfo.role.replace("ROLE_", ""),
      messageContent: inputText.trim(),
    }

    setLoading(true)
    try {
      const response = await fetch("http://192.168.1.17:8080/api/messaging/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(messageData),
      })

      if (response.ok) {
        const newMessage = await response.json()
        setMessages((prev) => [...prev, newMessage])
        setInputText("")
        setTimeout(() => scrollToBottom(), 100)
      } else {
        throw new Error("Erreur lors de l'envoi du message")
      }
    } catch (error) {
      console.error("Erreur:", error)
      Alert.alert("Erreur", "Impossible d'envoyer le message")
    } finally {
      setLoading(false)
    }
  }

  const scrollToBottom = () => {
    if (flatListRef.current && messages.length > 0) {
      flatListRef.current.scrollToEnd({ animated: true })
    }
  }

  const formatTime = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    if (date.toDateString() === today.toDateString()) {
      return "Aujourd'hui"
    } else if (date.toDateString() === yesterday.toDateString()) {
      return "Hier"
    } else {
      return date.toLocaleDateString()
    }
  }

  const renderMessage = ({ item, index }) => {
    const isMyMessage = item.senderId === Number.parseInt(userInfo.id)
    const showDate = index === 0 || formatDate(item.sentAt) !== formatDate(messages[index - 1].sentAt)

    return (
      <View>
        {showDate && (
          <View style={styles.dateContainer}>
            <Text style={styles.dateText}>{formatDate(item.sentAt)}</Text>
          </View>
        )}

        <View style={[styles.messageContainer, isMyMessage ? styles.myMessage : styles.otherMessage]}>
          <View style={[styles.messageBubble, isMyMessage ? styles.myMessageBubble : styles.otherMessageBubble]}>
            {!isMyMessage && <Text style={styles.senderName}>{item.senderName}</Text>}
            <Text style={[styles.messageText, isMyMessage ? styles.myMessageText : styles.otherMessageText]}>
              {item.messageContent}
            </Text>
            <Text style={[styles.timeText, isMyMessage ? styles.myTimeText : styles.otherTimeText]}>
              {formatTime(item.sentAt)}
            </Text>
          </View>
        </View>
      </View>
    )
  }

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderMessage}
        style={styles.messagesList}
        onContentSizeChange={scrollToBottom}
        onLayout={scrollToBottom}
      />

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Tapez votre message..."
          multiline
          maxLength={1000}
        />
        <TouchableOpacity
          style={[styles.sendButton, (!inputText.trim() || loading) && styles.sendButtonDisabled]}
          onPress={sendMessage}
          disabled={!inputText.trim() || loading}
        >
          <MaterialIcons name="send" size={24} color={!inputText.trim() || loading ? "#ccc" : "white"} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  messagesList: {
    flex: 1,
    paddingHorizontal: 16,
  },
  dateContainer: {
    alignItems: "center",
    marginVertical: 10,
  },
  dateText: {
    backgroundColor: "#e0e0e0",
    color: "#666",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    fontSize: 12,
  },
  messageContainer: {
    marginVertical: 2,
  },
  myMessage: {
    alignItems: "flex-end",
  },
  otherMessage: {
    alignItems: "flex-start",
  },
  messageBubble: {
    maxWidth: "80%",
    padding: 12,
    borderRadius: 18,
  },
  myMessageBubble: {
    backgroundColor: "#5678FF",
    borderBottomRightRadius: 4,
  },
  otherMessageBubble: {
    backgroundColor: "white",
    borderBottomLeftRadius: 4,
  },
  senderName: {
    fontSize: 12,
    color: "#5678FF",
    fontWeight: "bold",
    marginBottom: 4,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 20,
  },
  myMessageText: {
    color: "white",
  },
  otherMessageText: {
    color: "#333",
  },
  timeText: {
    fontSize: 11,
    marginTop: 4,
  },
  myTimeText: {
    color: "rgba(255,255,255,0.7)",
    textAlign: "right",
  },
  otherTimeText: {
    color: "#666",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    padding: 16,
    backgroundColor: "white",
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginRight: 12,
    maxHeight: 100,
    fontSize: 16,
  },
  sendButton: {
    backgroundColor: "#5678FF",
    borderRadius: 20,
    width: 44,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
  },
  sendButtonDisabled: {
    backgroundColor: "#ccc",
  },
})

export default ChatConversation
