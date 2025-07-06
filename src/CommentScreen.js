import React, {useState, useEffect}from 'react'
import { Alert, Text } from 'react-native';
import { StyleSheet,Image, View,RefreshControl,ScrollView,TextInput,TouchableOpacity,TouchableHighlight} from 'react-native';
import { Avatar,Button, Card, Title, Paragraph } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Loader from './Loader';
const CommentScreen =() =>{
    const [currentDate, setCurrentDate] = useState('');
    const [currentDay, setCurrentDay] = useState('');
    const [currentMonth, setCurrentMonth] = useState('');
    const [username,setUsername]= useState('');
    const [Data, setData] = useState([]);
    const [isFetching, setIsFetching] = useState(false);
    const [loading, setLoading] = useState(false);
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
          setCurrentDate(
            date + '/' + month + '/' + year 
          );
          setCurrentDay(
            date 
          );
          setCurrentMonth(
            month 
          );
          readData();
          fetchData();

        }, []);
        const wait = (timeout) => {
          return new Promise(resolve => setTimeout(resolve, timeout));
        }
        const [refreshing, setRefreshing] = React.useState(false);

        const [comment, setCommentText] = React.useState('');
        const [reponse, setReponseText] = React.useState('');
        //POST json

        let formData = new FormData();
        formData.append('comment',comment);
        formData.append('personne',username);
        formData.append('reponse',reponse);
        formData.append('date',currentDate);
    const requestOptions = {
        method: 'POST',
        body: formData
    };
        const AddComment = async () =>{
          setLoading(true);         
          fetch('http://192.168.1.17:8080/api/newcomment', requestOptions)
        .then(response => response.json())
        .then(data => {

          // this is the data we get after putting our data, do whatever you want with this data
          console.log(JSON.stringify(data))
          alert(username+' comment added')
          setLoading(false);     }    
      );
        }

        const requestOptionsD = {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' }
      };


     /* const handleClick = async (id,key) => {
        fetch('http://192.168.43.75:8080/api/deletecommentaire/'+id, requestOptionsD)
           .then(response => response.json())
           .then(data => console.log(data));
          
       delete Data[key];
       
       alert('comment deleted')
       setRefreshing(true);
       wait(100).then(() => setRefreshing(false));
     };*/


        const fetchData = React.useCallback(async () => {
          setRefreshing(true);
  
          setLoading(true);
          fetch('http://192.168.1.17:8080/api/comments')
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
         
          
          <View style={styles.container}>
          <Text style={styles.textStyle}>
            {currentDate}
          </Text>
          <Card style={styles.card}>
          <View style={styles.box}><Text style={styles.text}>{currentDay}</Text><Text style={styles.text}>{currentMonth}</Text></View>
       <View>
         <TextInput
         
         style={styles.input}
         placeholder="Ajouter votre commentaire..."
         keyboardType="ascii-capable"
         onChangeText={comment => setCommentText(comment)}
            defaultValue={comment}
         />
                
        
              <Button style={styles.loginBtn} onPress={AddComment} >Ajouter</Button>
              <TextInput
        style={styles.input}
        placeholder="Réponse admin"
        keyboardType="ascii-capable"
        onChangeText={reponse => setReponseText(reponse)}
            defaultValue={reponse}
            />
       </View>
        </Card>
        <View>

        {Data.map((data,i) => ( 
      <Card key={i} style={styles.card}>
                  <View style={styles.box}><Text style={styles.text2}>{data.date}</Text></View>


        <View style={{marginLeft:5}}><Text style={{color:'grey',fontSize:20}}>{data.personne}:</Text><Text style={{fontFamily:'monospace'}}>{data.comment} </Text>
        
       <Text style={{color:'grey',fontSize:20}}>Réponse :</Text><Text style={{fontFamily:'monospace'}}>{data.reponse}</Text>
    
</View>

    </Card>
            ))}    
            </View>
    
          </View>
          
          </View></ScrollView>
    )
    }
export default CommentScreen;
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
        box1:{
          color:  '#1CC6AD',
          marginLeft:280
        },
        card:{
            marginTop:30,
            backgroundColor:'#DBFFF8'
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
        loginBtn:
   {
     width:"50%",
     borderRadius:10,
     backgroundColor:"#1CC6AD",
     marginLeft:150,
   }
    });
  
