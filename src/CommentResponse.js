import React, { useState, useEffect } from 'react';
import {
  Text,
  StyleSheet,
  View,
  TextInput,
  Button,
  ScrollView,
} from 'react-native';
import { Card, Avatar } from 'react-native-paper';

const CommentResponse = ({ route, navigation }) => {
  const [currentDate, setCurrentDate] = useState('');
  const [reponse, setReponseText] = useState('');

  const [answer] = useState(route.params.paramKey.reponse);
  const [comment] = useState(route.params.paramKey.comment);
  const [personne] = useState(route.params.paramKey.personne);
  const [date] = useState(route.params.paramKey.date);
  const [id] = useState(route.params.paramKey.id);

  useEffect(() => {
    const now = new Date();
    const formatted =
      now.getDate() +
      '/' +
      (now.getMonth() + 1) +
      '/' +
      now.getFullYear() +
      ' ' +
      now.getHours() +
      ':' +
      now.getMinutes();
    setCurrentDate(formatted);
  }, []);

  const handleClickU = async (id) => {
    fetch(`http://192.168.1.20:8080/api/updatecomment/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: reponse,
    })
      .then((response) => response.json())
      .then((data) => {
        alert('Réponse ajoutée ✅');
        navigation.navigate('CommentA');
      });
  };

  return (
    <ScrollView contentContainerStyle={styles.wrapper}>
      <Text style={styles.dateText}>📅 {currentDate}</Text>

      <Card style={styles.card}>
        <View style={styles.header}>
          <Avatar.Text
            size={40}
            label={personne?.charAt(0).toUpperCase() || 'P'}
            style={styles.avatar}
          />
          <View style={styles.headerText}>
            <Text style={styles.person}>{personne}</Text>
            <Text style={styles.date}>{date}</Text>
          </View>
        </View>

        <View style={styles.body}>
          <Text style={styles.label}>💬 Commentaire :</Text>
          <Text style={styles.comment}>{comment}</Text>

          <Text style={styles.label}>✏️ Réponse :</Text>
          <TextInput
            placeholder="Écris une réponse ici..."
            multiline
            numberOfLines={4}
            style={styles.input}
            onChangeText={(text) => setReponseText(text)}
            defaultValue={answer}
          />

          <View style={styles.btnContainer}>
            <Button
              title="Envoyer la réponse"
              onPress={() => handleClickU(id)}
              color="#1CC6AD"
            />
          </View>
        </View>
      </Card>
    </ScrollView>
  );
};

export default CommentResponse;

const styles = StyleSheet.create({
  wrapper: {
    padding: 16,
    backgroundColor: '#F5F7FA',
    flexGrow: 1,
  },
  dateText: {
    fontSize: 12,
    textAlign: 'center',
    color: '#666',
    marginBottom: 10,
    fontStyle: 'italic',
  },
  card: {
    borderRadius: 12,
    padding: 16,
    backgroundColor: '#ffffff',
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    backgroundColor: '#1CC6AD',
  },
  headerText: {
    marginLeft: 10,
  },
  person: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  date: {
    fontSize: 12,
    color: '#888',
  },
  body: {
    marginTop: 10,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#555',
    marginTop: 8,
    marginBottom: 4,
  },
  comment: {
    fontSize: 14,
    color: '#000',
    marginLeft: 6,
  },
  input: {
    marginTop: 8,
    borderColor: '#1CC6AD',
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    fontSize: 14,
    backgroundColor: '#F9F9F9',
    textAlignVertical: 'top',
  },
  btnContainer: {
    marginTop: 16,
    alignItems: 'flex-end',
  },
});
