
"use client"

import { useState, useRef } from "react"
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Dimensions,
} from "react-native"
import axios from "axios"

const { width, height } = Dimensions.get("window")

export default function ChatScreen() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef()

  const sendMessage = async () => {
    if (!input.trim()) return

    const userMessage = { role: "user", content: input }
    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    try {
      const response = await axios.post("http://192.168.1.20:8080/api/chat", {
        message: input,
      })
      const botMessage = { role: "assistant", content: response.data }
      setMessages((prev) => [...prev, botMessage])
      scrollRef.current?.scrollToEnd({ animated: true })
    } catch (error) {
      console.error("Erreur : ", error.message)
    } finally {
      setIsTyping(false)
    }
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Your ✨ AI</Text>
        <Text style={styles.subtitle}>Companion for</Text>
        <Text style={styles.subtitle}>Everyday</Text>
      </View>

      {/* Robot Avatar */}
      <View style={styles.robotContainer}>
        <View style={styles.robot}>
          <View style={styles.robotFace}>
            <View style={styles.eye} />
            <View style={styles.eye} />
            <View style={styles.mouth} />
          </View>
        </View>
      </View>

      {/* Chat Messages */}
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.chatContainer}>
        <ScrollView
          style={styles.messages}
          ref={scrollRef}
          onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
          showsVerticalScrollIndicator={false}
        >
          {messages.length === 0 && (
            <View style={styles.welcomeContainer}>
              <View style={styles.speechBubble}>
                <Text style={styles.welcomeText}>Hey there! 👋</Text>
                <Text style={styles.welcomeText}>Need a boost?</Text>
              </View>
            </View>
          )}

          {messages.map((msg, idx) => (
            <View
              key={idx}
              style={[styles.messageContainer, msg.role === "user" ? styles.userMessage : styles.botMessage]}
            >
              <Text style={[styles.messageText, msg.role === "user" ? styles.userText : styles.botText]}>
                {msg.content}
              </Text>
            </View>
          ))}

          {isTyping && (
            <View style={[styles.messageContainer, styles.botMessage]}>
              <Text style={styles.typingText}>AI is typing...</Text>
            </View>
          )}
        </ScrollView>

        {/* Bottom Controls */}
        <View style={styles.bottomContainer}>
          <View style={styles.inputContainer}>
            <TextInput
              value={input}
              onChangeText={setInput}
              style={styles.input}
              placeholder="Écris un message..."
              placeholderTextColor="#999"
              multiline
            />
            <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
              <Text style={styles.sendButtonText}>→</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.controlButtons}>
            <TouchableOpacity style={styles.sideButton}>
              <Text style={styles.buttonIcon}>💬</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.centerButton}>
              <View style={styles.centerButtonInner} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.sideButton}>
              <Text style={styles.buttonIcon}>⋯</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    alignItems: "center",
    paddingTop: 60,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#2c3e50",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 28,
    fontWeight: "300",
    color: "#7f8c8d",
    textAlign: "center",
  },
  robotContainer: {
    alignItems: "center",
    marginVertical: 20,
  },
  robot: {
    width: 120,
    height: 140,
    backgroundColor: "#ffffff",
    borderRadius: 60,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  robotFace: {
    width: 80,
    height: 60,
    backgroundColor: "#2c3e50",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  eye: {
    width: 8,
    height: 8,
    backgroundColor: "#3498db",
    borderRadius: 4,
    marginHorizontal: 8,
  },
  mouth: {
    position: "absolute",
    bottom: 12,
    width: 12,
    height: 6,
    backgroundColor: "#3498db",
    borderRadius: 3,
  },
  chatContainer: {
    flex: 1,
  },
  messages: {
    flex: 1,
    paddingHorizontal: 20,
  },
  welcomeContainer: {
    alignItems: "center",
    marginTop: 20,
  },
  speechBubble: {
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 20,
    borderBottomLeftRadius: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  welcomeText: {
    fontSize: 16,
    color: "#2c3e50",
    textAlign: "center",
  },
  messageContainer: {
    marginVertical: 8,
    maxWidth: "80%",
  },
  userMessage: {
    alignSelf: "flex-end",
    backgroundColor: "#3498db",
    borderRadius: 20,
    borderBottomRightRadius: 5,
    padding: 12,
  },
  botMessage: {
    alignSelf: "flex-start",
    backgroundColor: "#ffffff",
    borderRadius: 20,
    borderBottomLeftRadius: 5,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  userText: {
    color: "#ffffff",
  },
  botText: {
    color: "#2c3e50",
  },
  typingText: {
    color: "#7f8c8d",
    fontStyle: "italic",
  },
  bottomContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    backgroundColor: "#ffffff",
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#2c3e50",
    maxHeight: 100,
    paddingVertical: 5,
  },
  sendButton: {
    width: 40,
    height: 40,
    backgroundColor: "#3498db",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },
  sendButtonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
  controlButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  sideButton: {
    width: 50,
    height: 50,
    backgroundColor: "#2c3e50",
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  centerButton: {
    width: 70,
    height: 70,
    backgroundColor: "#ffffff",
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#3498db",
  },
  centerButtonInner: {
    width: 40,
    height: 40,
    backgroundColor: "#3498db",
    borderRadius: 20,
  },
  buttonIcon: {
    fontSize: 20,
    color: "#ffffff",
  },
})
