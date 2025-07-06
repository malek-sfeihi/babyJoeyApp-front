import * as React from 'react';
import { StyleSheet,Image, View, SafeAreaView,Text,Button,TouchableOpacity } from 'react-native';

const HealthD = ({ navigation }) => {
    return(
        <View style={{ justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row', flex: 1}}>
          <View>
          </View>
          <View style={styles.container}>
            <Text>Hello admin</Text>
        </View>
        </View>
        
    )}
export default HealthD;
const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    paddingLeft:20,
    paddingRight:20   },
    
  })