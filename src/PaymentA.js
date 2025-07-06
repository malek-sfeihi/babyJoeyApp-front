import React, {useState, useRef,useEffect}from 'react'
import { Alert, Text } from 'react-native';
import { StyleSheet,Image, View,SafeAreaView,ScrollView,TextInput,RefreshControl,TouchableHighlight,FlatList} from 'react-native';
import { Avatar,Button, Card } from 'react-native-paper';
import { TouchableOpacity } from 'react-native-gesture-handler';
import Editbtn from './Editbtn';
import Deletebtn from './Deletebtn'
import { useNavigation } from '@react-navigation/native';

const wait = (timeout) => {
  return new Promise(resolve => setTimeout(resolve, timeout));
}
const PaymentA =() =>{



    const navigation = useNavigation(); 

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
          fetchData();
        }, []);
        
      { /*   const MyDataPut = React.useCallback(async (id) => {
            setRefreshing(true);
    
            fetch(`http://192.168.1.109:8020/api/updatefactpaie/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },

              body:reponse
        })        .then(response => {
            return response.json()
        })
        .then(data => {

            // this is the data we get after putting our data, do whatever you want with this data
            console.log(data) ;
            alert('answer added');
            setRefreshing(false);
          }    

        );
        },[]);  */}
       const requestOptionsD = {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' }
      };

        const handleClick = async (id,key) => {
          fetch('http://192.168.1.17:8080/api/deletefactpaie/'+id, requestOptionsD)
             .then(response => response.json())
             .then(data => console.log(data));
            
         delete Data[key];
         
         alert('Facture supprimer avec succés')
         setRefreshing(true);
         wait(100).then(() => setRefreshing(false));
  };
      
        const wait = (timeout) => {
          return new Promise(resolve => setTimeout(resolve, timeout));
        }
        const [refreshing, setRefreshing] = React.useState(false);
        const fetchData = React.useCallback(async () => {
          setRefreshing(true);
  
          fetch('http://192.168.1.17:8080/api/factures')
            .then((response) => response.json())
            .then((responseJson) => {
              
              console.log(responseJson)
              setData(responseJson);    
              setRefreshing(false);
             
            })
            .catch((error) => {
              console.error(error);
            });
          },[refreshing])
  
       
        
        return (
         
          <ScrollView  refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={fetchData} />
          } >
           
          <View style={{ justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row', flex: 1}}>
          
          <View>

</View>
          <View style={styles.container}>
         
          <Text style={styles.textStyle}> {currentDate} </Text>
 

      
    <View>

    {Data.map((data,i) => (
    <TouchableOpacity key={data.id || i}>
      <Card style={styles.card}>
     
             

        <View style={{marginLeft:5}}>

        <View style={{marginLeft:5}}><Text style={{color:'grey',fontSize:20}}><Text>Nom du Parent :</Text>{data.idParent}</Text><Text style={{fontFamily:'monospace'}}>{data.comment} </Text>
        
        <Text style={{fontFamily:'monospace'}}><Text>Status du paiement :</Text>{data.status} </Text>
        
        <Text style={{fontFamily:'monospace'}}><Text>Date du paiement :</Text>{data.date} </Text>
        <Text style={{fontFamily:'monospace'}}><Text>Le montant en dinars :</Text>{data.monthlyAmount} </Text>
        <Text style={{fontFamily:'monospace'}}><Text>Contenu :</Text>{data.contenu} </Text>
 </View>
        
      
</View>
<Deletebtn  onPress={()=> handleClick(data.id,i)}>
                    <Image style={styles.icon} source={require('./Delete.png')} />
                 
        </Deletebtn>

       <Editbtn onPress={() =>navigation.navigate('UpdateFacture', {paramKey:data})} >
                    <Image style={styles.icon} source={require('./edit.png')} />
                 
    </Editbtn> 
        
      
    </Card>
    </TouchableOpacity>
    ))}
    </View>
    
    </View>
    </View>
</ScrollView>
        )   
    }
    
    export default PaymentA;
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
        paragraph: {
          fontSize: 18,
          fontWeight: 'bold',
          textAlign: 'center',
          color:'#FFC0F0'
        },
        card:{

            marginTop:30,
            backgroundColor:'#FFF0DA',
            borderWidth:2,
            borderColor:'#FFCC84'

            
        },
        card1:{

            marginTop:30,
            backgroundColor:'#DBFFF8'
        },
        input: {
            margin: 12,
            borderWidth: 1,
            borderColor:'white'
          },
        
        box:{

            width: 50,
            height:50,
            backgroundColor:'#1CC6AD',
            borderRadius:5,
            margin:5
        },
        box1:{

        color:  '#1CC6AD',
        marginLeft:280
      },
      text1:{

        color:'#1CC6AD',
        marginLeft:10
    },
        text:{

            color:'#DBFFF8',
            marginLeft:10
        },
        text2:{

          color:'#DBFFF8',
          marginLeft:10,
          fontSize:10
      },
        loginBtn:{

     width:"50%",
     borderRadius:10,
     backgroundColor:"#1CC6AD",
     marginLeft:150,
   },
   icon:{

    width:20,
    height:20,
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
 }
 ,view: {
  backgroundColor: "#eee",
  marginLeft:280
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