import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
} from 'react-native';
import { Card } from 'react-native-paper';
import { Video } from 'expo-av';

const MediaDetailA = ({ route }) => {
  const { titre, description, date, gallerie, video: videoUri } = route.params.paramKey;

  const video = useRef(null);
  const [status, setStatus] = useState({});

  return (
    <ScrollView style={{ backgroundColor: '#F7F9FC' }}>
      <View style={styles.page}>



        <View style={styles.container}>
          <Card style={styles.card} elevation={4}>
            <View style={styles.header}>
              <Text style={styles.title}>{titre}</Text>
              <Text style={styles.description}>{description}</Text>
            </View>

            <View style={styles.metaContainer}>
              <Image
                style={styles.icon}
                source={{
                  uri: 'https://img.icons8.com/color/96/3498db/calendar.png',
                }}
              />
              <Text style={styles.dateText}>{date}</Text>
            </View>

            {gallerie ? (
              <Image source={{ uri: gallerie }} style={styles.mediaImage} />
            ) : null}

            {videoUri ? (
              <Video
                ref={video}
                style={styles.video}
                source={{ uri: videoUri }}
                useNativeControls
                resizeMode="contain"
                isLooping
                onPlaybackStatusUpdate={status => setStatus(() => status)}
              />
            ) : null}
          </Card>
        </View>
      </View>
    </ScrollView>
  );
};

export default MediaDetailA;

const styles = StyleSheet.create({
  page: {
    flexDirection: 'row',
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
  },
  card: {
    borderRadius: 12,
    backgroundColor: '#ffffff',
    padding: 20,
  },
  header: {
    marginBottom: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1D3557',
    marginBottom: 5,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#444',
    textAlign: 'center',
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: 6,
  },
  dateText: {
    fontSize: 14,
    color: '#333',
  },
  mediaImage: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginTop: 15,
    marginBottom: 10,
  },
  video: {
    width: '100%',
    height: 250,
    borderRadius: 10,
    marginTop: 15,
  },
});
