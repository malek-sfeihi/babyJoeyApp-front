import React, { useState, useRef, useEffect } from 'react';
import { Alert, Text, StyleSheet, Image, View, ScrollView, TextInput, RefreshControl, TouchableHighlight, FlatList } from 'react-native';
import { Avatar, Card } from 'react-native-paper';
import { TouchableOpacity } from 'react-native-gesture-handler';

const wait = (timeout) => {
  return new Promise(resolve => setTimeout(resolve, timeout));
}

const CommentScreenA = ({ navigation }) => {
  const [currentDate, setCurrentDate] = useState('');
  const [username, setUsername] = useState('');
  const [Data, setData] = useState([]);
  const [reponse, setReponseText] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const now = new Date();
    const date = now.toLocaleDateString();
    const time = now.toLocaleTimeString();
    setCurrentDate(`${date} ${time}`);

    fetchData();
  }, []);

  const requestOptionsD = {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' }
  };

  const handleClick = async (id, key) => {
    fetch('http://192.168.1.17:8080/api/deletecommentaire/' + id, requestOptionsD)
      .then(response => response.json())
      .then(data => console.log(data));

    delete Data[key];
    alert('Le commentaire a été supprimé');
    setRefreshing(true);
    wait(100).then(() => setRefreshing(false));
  };

  const fetchData = async () => {
    setRefreshing(true);

    fetch('http://192.168.1.17:8080/api/comments')
      .then((response) => response.json())
      .then((responseJson) => {
        setData(responseJson);
        setRefreshing(false);
      })
      .catch((error) => {
        console.error(error);
      });
  };

  return (
    <ScrollView refreshControl={<RefreshControl refreshing={refreshing} onRefresh={fetchData} />}>
      <View style={styles.container}>
        <Text style={styles.dateText}>📅 {currentDate}</Text>

        {Data.map((data, i) => (
          <Card key={i} style={styles.commentCard}>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('CommentResponse', {
                  paramKey: data,
                })
              }>
              <View style={styles.headerRow}>
                <Avatar.Text size={40} label={data.personne?.charAt(0).toUpperCase() || 'P'} style={styles.avatar} />
                <View style={styles.commentHeader}>
                  <Text style={styles.personName}>{data.personne}</Text>
                  <Text style={styles.dateLabel}>{data.date}</Text>
                </View>
              </View>

              <View style={styles.commentBody}>
                <Text style={styles.commentLabel}>💬 Commentaire :</Text>
                <Text style={styles.commentText}>{data.comment}</Text>
                <Text style={styles.commentLabel}>✅ Réponse :</Text>
                <Text style={styles.responseText}>{data.reponse || "Pas encore de réponse"}</Text>
              </View>

              <TouchableHighlight
                style={[styles.deleteButton]}
                onPress={() => handleClick(data.id, i)}
                underlayColor="#ffdddd">
                <Image style={styles.icon} source={require('./trash.png')} />
              </TouchableHighlight>
            </TouchableOpacity>
          </Card>
        ))}
      </View>
    </ScrollView>
  );
};

export default CommentScreenA;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#F5F7FA"
  },
  dateText: {
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 10,
    fontStyle: 'italic',
    color: '#666',
  },
  commentCard: {
    marginVertical: 12,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    elevation: 3,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 1, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    backgroundColor: '#1CC6AD',
  },
  commentHeader: {
    marginLeft: 10,
    justifyContent: 'center',
  },
  personName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  dateLabel: {
    fontSize: 12,
    color: '#888',
  },
  commentBody: {
    marginTop: 10,
    paddingLeft: 4,
  },
  commentLabel: {
    fontSize: 13,
    color: '#444',
    fontWeight: '600',
    marginTop: 8,
  },
  commentText: {
    fontSize: 14,
    color: '#000',
    marginTop: 2,
    paddingLeft: 10,
  },
  responseText: {
    fontSize: 14,
    color: '#1CC6AD',
    marginTop: 2,
    paddingLeft: 10,
    fontStyle: 'italic',
  },
  deleteButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: "#FFE2E2",
    padding: 8,
    borderRadius: 20,
  },
  icon: {
    width: 16,
    height: 16,
    tintColor: "#D00000",
  },
});
