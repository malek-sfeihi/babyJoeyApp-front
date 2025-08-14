"use client"

import React, { useEffect, useState } from "react"
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from "react-native"
import Icon from "react-native-vector-icons/MaterialIcons"
import { useNavigation } from "@react-navigation/native"

const FicheEnfant = ({ route }) => {
  const navigation = useNavigation()

  // États pour les données
  const [fetchdata, setFetchdata] = useState([])
  const [nomp, setNomP] = useState("")
  const [prenomp, setPrenomP] = useState("")
  const [nom, setnom] = React.useState(route.params.paramKey.nom)
  const [prenon, setprenon] = React.useState(route.params.paramKey.prenon)
  const [dateNaissance, setdateNaissance] = React.useState(route.params.paramKey.dateNaissance)
  const [numInscription, setnumInscription] = React.useState(route.params.paramKey.numInscription)
  const [allergie, setallergie] = React.useState(route.params.paramKey.allergie)
  const [typeAllergie, settypeAllergie] = React.useState(route.params.paramKey.typeAllergie)
  const [description, setdescription] = React.useState(route.params.paramKey.description)
  const [idParent, setidParent] = React.useState(route.params.paramKey.idParent)
  const [imageEnfant, setimageEnfant] = React.useState(route.params.paramKey.imageEnfant)
  const [id, setId] = React.useState(route.params.paramKey.id)

  useEffect(() => {
    fetchDataById(id)
  }, [])

  // Fonction pour calculer l'âge corrigée
  const calculateAge = (birthDate) => {
    if (!birthDate) return "Age non disponible"

    console.log("Date de naissance reçue:", birthDate) // Debug

    let birth

    // Gestion de différents formats de date
    if (typeof birthDate === "string") {
      // Si la date est au format DD/MM/YYYY
      if (birthDate.includes("/")) {
        const parts = birthDate.split("/")
        if (parts.length === 3) {
          // Convertir DD/MM/YYYY en MM/DD/YYYY pour JavaScript
          birth = new Date(parts[2], parts[1] - 1, parts[0])
        }
      }
      // Si la date est au format YYYY-MM-DD
      else if (birthDate.includes("-")) {
        birth = new Date(birthDate)
      }
      // Autres formats
      else {
        birth = new Date(birthDate)
      }
    } else {
      birth = new Date(birthDate)
    }

    // Vérifier si la date est valide
    if (isNaN(birth.getTime())) {
      console.log("Date invalide:", birthDate)
      return "Date invalide"
    }

    const today = new Date()

    console.log("Date de naissance parsée:", birth) // Debug
    console.log("Date d'aujourd'hui:", today) // Debug

    let years = today.getFullYear() - birth.getFullYear()
    let months = today.getMonth() - birth.getMonth()
    let days = today.getDate() - birth.getDate()

    // Ajustement si le jour n'est pas encore passé ce mois
    if (days < 0) {
      months--
      // Obtenir le nombre de jours du mois précédent
      const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0)
      days += lastMonth.getDate()
    }

    // Ajustement si le mois n'est pas encore passé cette année
    if (months < 0) {
      years--
      months += 12
    }

    console.log("Calcul:", years, "ans", months, "mois") // Debug

    if (years === 0) {
      return `${months} mois`
    } else if (years === 1) {
      return `1 an ${months} mois`
    } else {
      return `${years} ans ${months} mois`
    }
  }

  async function fetchDataById(id) {
    fetch(`http://192.168.1.20:8080/api/user/${idParent}`)
      .then((response) => response.json())
      .then((responseJson) => {
        console.log(responseJson)
        setFetchdata(responseJson)
      })
      .catch((error) => {
        console.error(error)
      })

    for (const key in fetchdata) {
      setNomP(fetchdata.nom[key])
      setPrenomP(fetchdata.prenom[key])
    }
  }

  const handleUrgence = () => {
    console.log("Urgence pressed")
    // Ajouter la logique de navigation ou d'action
  }

  const handleMedecin = () => {
    console.log("Médecin pressed")
    // Ajouter la logique de navigation ou d'action
  }

  const handleInfirmerie = () => {
    console.log("Infirmerie pressed")
    // Ajouter la logique de navigation ou d'action
  }

  const handleVaccin = () => {
    console.log("Vaccin pressed")
    // Ajouter la logique de navigation ou d'action
  }

  return (
    <ScrollView style={styles.container}>

      <View style={styles.content}>
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <Image
              style={styles.avatar}
              source={{
                uri: imageEnfant || "https://via.placeholder.com/80x80/CCCCCC/FFFFFF?text=Photo",
              }}
            />
          </View>
          <Text style={styles.name}>
            {nom} {prenon}
          </Text>
          <Text style={styles.age}>{calculateAge(dateNaissance)}</Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonsContainer}>
          <TouchableOpacity style={[styles.actionButton, styles.urgenceButton]} onPress={handleUrgence}>
            <Icon name="favorite" size={20} color="white" />
            <Text style={styles.buttonText}>Visite Médicale</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.actionButton, styles.medecinButton]} onPress={handleMedecin}>
            <Icon name="add" size={20} color="white" />
            <Text style={styles.buttonText}></Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.actionButton, styles.infirmerieButton]} onPress={handleInfirmerie}>
            <Icon name="work" size={20} color="white" />
            <Text style={styles.buttonText}>Documents</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.actionButton, styles.vaccinButton]} onPress={handleVaccin}>
            <Icon name="check" size={20} color="white" />
            <Text style={styles.buttonText}>Planning</Text>
          </TouchableOpacity>
        </View>

        {/* Transmission Section */}
        <Text style={styles.transmissionTitle}>Détails</Text>

        {/* Information Card */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Information :</Text>
            <Text style={styles.infoValue}>{id}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Parent :</Text>
            <Text style={styles.infoValue}>
              {fetchdata.nom} {fetchdata.prenom}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Num Inscription :</Text>
            <Text style={styles.infoValue}>{numInscription}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Date de naissance :</Text>
            <Text style={styles.infoValue}>{dateNaissance}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Allergie :</Text>
            <Text style={styles.infoValue}>{allergie}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Type d'allergie :</Text>
            <Text style={styles.infoValue}>{typeAllergie}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Description :</Text>
            <Text style={styles.infoValue}>{description}</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  )
}

export default FicheEnfant

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },
  header: {
    backgroundColor: "white",
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  orangeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#fb923c",
    marginRight: 8,
  },
  headerText: {
    color: "#fb923c",
    fontWeight: "500",
    fontSize: 16,
  },
  content: {
    padding: 16,
  },
  profileSection: {
    alignItems: "center",
    marginBottom: 32,
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: "white",
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#ec4899",
    marginBottom: 4,
  },
  age: {
    fontSize: 14,
    color: "#6b7280",
  },
  buttonsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 32,
  },
  actionButton: {
    width: "48%",
    height: 48,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  urgenceButton: {
    backgroundColor: "#ef4444",
  },
  medecinButton: {
    backgroundColor: "#22c55e",
  },
  infirmerieButton: {
    backgroundColor: "#f97316",
  },
  vaccinButton: {
    backgroundColor: "#a855f7",
  },
  buttonText: {
    color: "white",
    fontWeight: "500",
    marginLeft: 8,
    fontSize: 14,
  },
  transmissionTitle: {
    textAlign: "center",
    color: "#6b7280",
    fontWeight: "500",
    marginBottom: 16,
    fontSize: 16,
  },
  infoCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  infoRow: {
    flexDirection: "row",
    marginBottom: 12,
  },
  infoLabel: {
    fontWeight: "600",
    color: "#111827",
    minWidth: 140,
    fontSize: 16,
  },
  infoValue: {
    color: "#6b7280",
    flex: 1,
    fontSize: 16,
  },
})
