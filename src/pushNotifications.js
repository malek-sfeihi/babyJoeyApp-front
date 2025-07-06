// utils/pushNotifications.js
import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';

export async function registerForPushNotificationsAsync() {
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    alert('Permission refusée');
    return null;
  }

  const token = (await Notifications.getExpoPushTokenAsync()).data;
  console.log("📱 FCM Token reçu : ", token);
  return token;
}
