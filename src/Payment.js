import React, {useState, useRef,useEffect}from 'react'
import { Alert, Text } from 'react-native';
import { StyleSheet,Image, View,SafeAreaView,ScrollView,TextInput,RefreshControl,TouchableHighlight,FlatList} from 'react-native';

import { Avatar,Button, Card } from 'react-native-paper';
import NavScreen from './NavScreen';
import { TouchableOpacity } from 'react-native-gesture-handler';


const wait = (timeout) => {
  return new Promise(resolve => setTimeout(resolve, timeout));
}
const Payment =({route}) =>{


  const [currentDate, setCurrentDate] = useState('');
  const [currentDay, setCurrentDay] = useState('');
  const [currentMonth, setCurrentMonth] = useState('');
  const [username,setUsername]= useState('');
  const [Data, setData] = useState([]);
  const [reponse, setReponseText] =useState('');
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
      useEffect(() => {
        const readData = async () => {
          try {
            const username = await AsyncStorage.getItem('username');
            setUsername(username);
          } catch (e) {
            alert('Failed to fetch the data from storage')
          }
        }
        var date = new Date().getDate(); //Current Date
        var month = months[new Date().getMonth()]; //Current Month
        var year = new Date().getFullYear(); //Current Year
        var hours = new Date().getHours(); //Current Hours
        var min = new Date().getMinutes(); //Current Minutes
        var sec = new Date().getSeconds(); //Current Seconds
        setCurrentDate(
          date + '/' + month + '/' + year 
          + ' ' + hours + ':' + min + ':' + sec
        );
        setCurrentDay(
          date 
        );
        setCurrentMonth(
          month 
        );
        readData
        fetchData(id);
      }, []);
      
 
      const [id,setId]= React.useState(route.params.paramKey);

      const wait = (timeout) => {
        return new Promise(resolve => setTimeout(resolve, timeout));
      }
      const [refreshing, setRefreshing] = React.useState(false);
      const fetchData = React.useCallback(async () => {
        setRefreshing(true);
{/* /${id} */}
        fetch(`http://192.168.1.20:8080/api/factureP/${id}`) 
          .then((response) => response.json())
          .then((responseJson) => {
            
            console.log(responseJson)
            setData(responseJson);    
           
          })
          .catch((error) => {
            console.error(error);
          });
        },[])




       

 
     
      
      return (
       
        <ScrollView  >
         
        <View style={{ justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row', flex: 1}}>
        
    <NavScreen></NavScreen>
        <View style={styles.container}>
       
        <Text style={styles.textStyle}> {currentDate} </Text>
       
   

    
  <View>

  <TouchableOpacity >
  {Data.map((l,i)=> (

    <Card key={i} style={styles.card}>
   
          

      <View style={{marginLeft:5}}>

      <View style={{marginLeft:5}}><Text style={{fontSize:20,marginBottom:10}}><Text style={{fontWeight:'bold'}}>Status : </Text>{l.status}</Text>
      
      <Text style={{fontFamily:'monospace',marginBottom:10}}><Text style={{fontWeight:'bold'}}>Contenu :</Text>{l.contenu}.pdf </Text>
      
      <Text style={{fontFamily:'monospace',marginBottom:10}}><Text style={{fontWeight:'bold'}}>Date du paiement : </Text> {l.date} </Text>
      <Text style={{fontFamily:'monospace',marginBottom:10}}><Text style={{fontWeight:'bold'}}>Le montant en dinars : </Text>{l.monthlyAmount} </Text>
</View>
      
    
</View>

      
    
  </Card>
  ))}
  </TouchableOpacity>
  </View>
  
  </View>
  </View>
</ScrollView>
      )   
  }
  
  export default Payment;
  const styles = StyleSheet.create({
      textStyle: {
          fontSize: 10,
          color: '#F18062',
          marginLeft:180,
          fontFamily:'sans-serif',
          fontStyle:'italic',
          backgroundColor:"#FFF6DA"
      },   
      container: {
        flex: 1,
        justifyContent: 'center',
        paddingLeft:20,
        paddingRight:20   },
     
      card:{

          marginTop:30,
          backgroundColor:'#FFF0DA',
          borderWidth:2,
          borderColor:'#FFCC84',
          borderRadius:17

          
      },
    
     
      
      box:{

          width: 50,
          height:50,
          backgroundColor:'#1CC6AD',
          borderRadius:5,
          margin:5
      },
      
    

button: {
 height:35,
 flexDirection: 'row',
 justifyContent: 'center',
 alignItems: 'center',
 borderRadius:10,
 width:50,
 marginTop:5,
 bottom:10,
 left:10
},


SearchInput:{

  width:'80%',
  borderWidth:2,
  left:18,
  margin:20,
  borderColor:'#009688',
  backgroundColor:'#DBFFF8',
  borderRadius:20
},
  });