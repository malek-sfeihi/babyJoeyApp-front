"use client"

import { useState, useEffect, useRef } from "react"
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Keyboard,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from "react-native"
import { MaterialIcons } from "@expo/vector-icons"

const { height: screenHeight } = Dimensions.get("window")

const ChatConversation = ({ route, navigation }) => {
  const { conversationId, conversationData, userInfo } = route.params
  const [messages, setMessages] = useState([])
  const [inputText, setInputText] = useState("")
  const [loading, setLoading] = useState(false)
  const [keyboardVisible, setKeyboardVisible] = useState(false)
  const scrollViewRef = useRef(null)

  useEffect(() => {
    fetchMessages()
    markMessagesAsRead()

    const otherPersonName = getOtherPersonName()
    navigation.setOptions({
      headerShown: false, // On va créer notre propre header
    })

    // Écouter les événements du clavier
    const keyboardDidShowListener = Keyboard.addListener("keyboardDidShow", () => {
      setKeyboardVisible(true)
      setTimeout(() => scrollToBottom(), 100)
    })

    const keyboardDidHideListener = Keyboard.addListener("keyboardDidHide", () => {
      setKeyboardVisible(false)
    })

    // Actualiser les messages toutes les 3 secondes
    const interval = setInterval(fetchMessages, 3000)

    return () => {
      keyboardDidShowListener?.remove()
      keyboardDidHideListener?.remove()
      clearInterval(interval)
    }
  }, [])

  const getOtherPersonName = () =>
    userInfo.role === "ROLE_PARENT" ? conversationData.staffName : conversationData.parentName

  const fetchMessages = async () => {
    try {
      const response = await fetch(`http://192.168.1.20:8080/api/messaging/conversation/${conversationId}/messages`)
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
      await fetch(`http://192.168.1.20:8080/api/messaging/conversation/${conversationId}/mark-read/${userInfo.id}`, {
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
      const response = await fetch("http://192.168.1.20:8080/api/messaging/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(messageData),
      })

      if (response.ok) {
        const newMessage = await response.json()
        setMessages((prev) => [...prev, newMessage])
        setInputText("")
        setTimeout(() => scrollToBottom(), 100)
      }
    } catch (error) {
      console.error("Erreur:", error)
    } finally {
      setLoading(false)
    }
  }

  const scrollToBottom = () => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToEnd({ animated: true })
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

    if (date.toDateString() === today.toDateString()) return "Aujourd'hui"
    else if (date.toDateString() === yesterday.toDateString()) return "Hier"
    else return date.toLocaleDateString()
  }

  const renderMessage = (item, index) => {
    const isMine = item.senderId === Number.parseInt(userInfo.id)
    const showDate = index === 0 || formatDate(item.sentAt) !== formatDate(messages[index - 1]?.sentAt)

    return (
      <View key={item.id.toString()}>
        {showDate && (
          <View style={styles.dateContainer}>
            <Text style={styles.dateText}>{formatDate(item.sentAt)}</Text>
          </View>
        )}

        <View style={[styles.messageContainer, isMine ? styles.myMessageContainer : styles.theirMessageContainer]}>
          <View style={[styles.messageBubble, isMine ? styles.myBubble : styles.theirBubble]}>
            {!isMine && <Text style={styles.senderName}>{item.senderName}</Text>}
            <Text style={[styles.messageText, isMine ? styles.myMessageText : styles.theirMessageText]}>
              {item.messageContent}
            </Text>
            <Text style={[styles.messageTime, isMine ? styles.myMessageTime : styles.theirMessageTime]}>
              {formatTime(item.sentAt)}
            </Text>
          </View>
        </View>
      </View>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#6C5CE7" />

      {/* Header personnalisé */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>

        <View style={styles.headerInfo}>
          <View style={styles.headerAvatar}>
            <Text style={styles.headerAvatarText}>{getOtherPersonName()?.[0]?.toUpperCase()}</Text>
          </View>
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerName}>{getOtherPersonName()}</Text>
            <Text style={styles.headerStatus}>En ligne</Text>
          </View>
        </View>

        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerActionButton}>
            <MaterialIcons name="videocam" size={24} color="white" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerActionButton}>
            <MaterialIcons name="call" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={0}
      >
        <ScrollView
          ref={scrollViewRef}
          style={styles.messagesContainer}
          contentContainerStyle={styles.messagesContent}
          keyboardShouldPersistTaps="handled"
          onContentSizeChange={scrollToBottom}
          showsVerticalScrollIndicator={false}
        >
          {messages.map((item, index) => renderMessage(item, index))}

          {loading && (
            <View style={[styles.messageContainer, styles.theirMessageContainer]}>
              <View style={[styles.messageBubble, styles.theirBubble, styles.loadingBubble]}>
                <ActivityIndicator color="#6C5CE7" size="small" />
                <Text style={styles.loadingText}>Envoi en cours...</Text>
              </View>
            </View>
          )}
        </ScrollView>

        {/* Zone de saisie fixe en bas */}
        <View style={styles.inputArea}>
          <View style={styles.inputContainer}>
            <TouchableOpacity style={styles.attachButton}>
              <MaterialIcons name="add" size={24} color="#6C5CE7" />
            </TouchableOpacity>

            <TextInput
              style={styles.textInput}
              placeholder="Tapez votre message..."
              placeholderTextColor="#A0A0A0"
              value={inputText}
              onChangeText={setInputText}
              multiline
              maxLength={500}
              editable={!loading}
              onFocus={() => setTimeout(() => scrollToBottom(), 300)}
            />

            <TouchableOpacity
              style={[styles.sendButton, (!inputText.trim() || loading) && styles.sendButtonDisabled]}
              onPress={sendMessage}
              disabled={!inputText.trim() || loading}
            >
              {loading ? (
                <ActivityIndicator color="white" size="small" />
              ) : (
                <MaterialIcons name="send" size={20} color="white" />
              )}
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  header: {
    backgroundColor: "#6C5CE7",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingTop: 16,
  },
  backButton: {
    padding: 8,
    marginRight: 8,
  },
  headerInfo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  headerAvatarText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  headerTextContainer: {
    flex: 1,
  },
  headerName: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
  headerStatus: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 12,
  },
  headerActions: {
    flexDirection: "row",
  },
  headerActionButton: {
    padding: 8,
    marginLeft: 8,
  },
  keyboardView: {
    flex: 1,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingBottom: 20,
  },
  dateContainer: {
    alignItems: "center",
    marginVertical: 16,
  },
  dateText: {
    fontSize: 12,
    color: "#A0A0A0",
    backgroundColor: "#E8E8E8",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  messageContainer: {
    marginVertical: 2,
    paddingHorizontal: 4,
  },
  myMessageContainer: {
    alignItems: "flex-end",
  },
  theirMessageContainer: {
    alignItems: "flex-start",
  },
  messageBubble: {
    maxWidth: "80%",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
  },
  myBubble: {
    backgroundColor: "#6C5CE7",
    borderBottomRightRadius: 6,
  },
  theirBubble: {
    backgroundColor: "white",
    borderBottomLeftRadius: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  senderName: {
    fontSize: 12,
    color: "#6C5CE7",
    fontWeight: "600",
    marginBottom: 4,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 20,
  },
  myMessageText: {
    color: "white",
  },
  theirMessageText: {
    color: "#2D3748",
  },
  messageTime: {
    fontSize: 11,
    marginTop: 4,
  },
  myMessageTime: {
    color: "rgba(255,255,255,0.8)",
    textAlign: "right",
  },
  theirMessageTime: {
    color: "#A0A0A0",
  },
  loadingBubble: {
    flexDirection: "row",
    alignItems: "center",
  },
  loadingText: {
    marginLeft: 8,
    fontSize: 14,
    color: "#6C5CE7",
    fontStyle: "italic",
  },
  inputArea: {
    backgroundColor: "white",
    borderTopWidth: 1,
    borderTopColor: "#E8E8E8",
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: Platform.OS === "ios" ? 34 : 16,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    backgroundColor: "#F5F5F5",
    borderRadius: 25,
    paddingHorizontal: 4,
    paddingVertical: 4,
  },
  attachButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: "#2D3748",
    paddingHorizontal: 16,
    paddingVertical: 10,
    maxHeight: 100,
    textAlignVertical: "center",
  },
  sendButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#6C5CE7",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },
  sendButtonDisabled: {
    backgroundColor: "#D1D5DB",
  },
})

export default ChatConversation
