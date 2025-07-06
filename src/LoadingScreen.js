import { View, ActivityIndicator, Text, StyleSheet } from "react-native"

const LoadingScreen = () => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#5678FF" />
      <Text style={styles.text}>Chargement...</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f4ff",
  },
  text: {
    marginTop: 10,
    fontSize: 16,
    color: "#5678FF",
  },
})

export default LoadingScreen
