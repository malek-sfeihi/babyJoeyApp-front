import React from "react";
import { Alert, Text } from 'react-native';
import { StyleSheet,Image, View,SafeAreaView,ScrollView} from 'react-native';
import NavScreen from './NavScreen';
import { Avatar,Button, Card, Title, Paragraph } from 'react-native-paper';
const PlanningP =() =>{
    const LeftContent = props => <Avatar.Icon {...props} icon="folder" />

return (
    <ScrollView >
        <View style={{ justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row', flex: 1}}>
        <View>
        <NavScreen></NavScreen>
        </View>
        <View style={styles.container}>
        <Text>Planning</Text>
      </View>
      
        </View>
        </ScrollView>
)
}

export default PlanningP;
const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      paddingLeft:20,
      paddingRight:20   },
    paragraph: {
      fontSize: 18,
      fontWeight: 'bold',
      textAlign: 'center',
      color:'#FFC0F0'
    },
    card:{
        marginTop:30
    }
  });
  