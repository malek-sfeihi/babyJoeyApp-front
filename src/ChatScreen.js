import React, { useEffect, useRef, useState } from "react"
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from "react-native"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { MaterialIcons } from "@expo/vector-icons"
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view"

const ChatScreen = () => {
  const [messages, setMessages] = useState([])
  const [inputText, setInputText] = useState("")
  const [loading, setLoading] = useState(false)
  const [parentId, setParentId] = useState(null)
  const scrollViewRef = useRef(null)

  useEffect(() => {
    initializeChat()
  }, [])

  const initializeChat = async () => {
    const storedUserId = await AsyncStorage.getItem("userId")
    if (!storedUserId) return
    setParentId(storedUserId)
    const welcomeMessage = {
      id: "welcome",
      text: "Bonjour ! Posez-moi vos questions sur le jardin d'enfants.",
      isUser: false,
      timestamp: new Date(),
      source: "SYSTEM",
    }
    setMessages([welcomeMessage])
    loadChatHistory(storedUserId)
  }

  const loadChatHistory = async (parentId) => {
    try {
      const response = await fetch(`http://192.168.1.17:8080/api/chat/history/${parentId}`)
      if (response.ok) {
        const history = await response.json()
        const historyMessages = history.slice(0, 5).flatMap((item, index) => [
          {
            id: `history-q-${index}`,
            text: item.question,
            isUser: true,
            timestamp: new Date(item.createdAt),
          },
          {
            id: `history-a-${index}`,
            text: item.answer,
            isUser: false,
            timestamp: new Date(item.createdAt),
            source: item.source,
          },
        ])
        setMessages((prev) => [...prev, ...historyMessages])
      }
    } catch (error) {
      console.error("Erreur historique:", error)
    }
  }

  const sendMessage = async () => {
    if (!inputText.trim() || loading || !parentId) return
    const userMessage = {
      id: Date.now().toString(),
      text: inputText.trim(),
      isUser: true,
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMessage])
    setInputText("")
    setLoading(true)
    try {
      const response = await fetch("http://192.168.1.17:8080/api/chat/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: userMessage.text,
          parentId: Number.parseInt(parentId),
        }),
      })
      if (response.ok) {
        const data = await response.json()
        const botMessage = {
          id: (Date.now() + 1).toString(),
          text: data.answer,
          isUser: false,
          timestamp: new Date(),
          source: data.source,
        }
        setMessages((prev) => [...prev, botMessage])
      }
    } catch (error) {
      console.error("Erreur send:", error)
    } finally {
      setLoading(false)
    }
  }

  const renderMessage = (message) => (
    <View
      key={message.id}
      style={[styles.messageContainer, message.isUser ? styles.userMessage : styles.botMessage]}
    >
      <Text style={styles.messageText}>{message.text}</Text>
      {!message.isUser && message.source && (
        <Text style={styles.sourceText}>
          {message.source === "FAQ" ? "💡 FAQ" : message.source === "AI" ? "🤖 IA" : ""}
        </Text>
      )}
      <Text style={styles.timestampText}>{message.timestamp.toLocaleTimeString()}</Text>
    </View>
  )

  return (
    <KeyboardAwareScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      extraScrollHeight={120}
      enableOnAndroid={true}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      ref={scrollViewRef}
    >
      {messages.map(renderMessage)}

      {loading && (
        <View style={[styles.messageContainer, styles.botMessage]}>
          <Text style={styles.loadingText}>Assistant en train d'écrire...</Text>
        </View>
      )}

      {/* Zone de saisie de message */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Posez votre question..."
          multiline
          maxLength={500}
          editable={!loading}
        />
        <TouchableOpacity
          style={[
            styles.sendButton,
            (!inputText.trim() || loading) && styles.sendButtonDisabled,
          ]}
          onPress={sendMessage}
          disabled={!inputText.trim() || loading}
        >
          <MaterialIcons name="send" size={24} color="white" />
        </TouchableOpacity>
      </View>
    </KeyboardAwareScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EFF5FF",
  },
  scrollContent: {
    padding: 15,
    paddingBottom: 150, // pour que l'input ne cache pas les messages
  },
  messageContainer: {
    marginVertical: 4,
    padding: 10,
    borderRadius: 12,
    maxWidth: "85%",
  },
  userMessage: {
    backgroundColor: "#B9FBC0",
    alignSelf: "flex-end",
  },
  botMessage: {
    backgroundColor: "#FFF",
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  messageText: {
    fontSize: 16,
  },
  timestampText: {
    fontSize: 10,
    color: "#666",
    marginTop: 4,
    alignSelf: "flex-end",
  },
  sourceText: {
    fontSize: 12,
    color: "#999",
    marginTop: 4,
  },
  inputContainer: {
    flexDirection: "row",
    marginTop: 10,
    padding: 10,
    borderTopWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
    alignItems: "flex-end",
    borderRadius: 20,
  },
  textInput: {
    flex: 1,
    padding: 10,
    fontSize: 16,
    backgroundColor: "#F5F5F5",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ccc",
    maxHeight: 120,
  },
  sendButton: {
    marginLeft: 10,
    backgroundColor: "#4B6CB7",
    borderRadius: 20,
    padding: 10,
  },
  sendButtonDisabled: {
    backgroundColor: "#aaa",
  },
  loadingText: {
    fontStyle: "italic",
    color: "#666",
  },
})

export default ChatScreen
