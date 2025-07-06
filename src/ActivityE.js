import React, {useState, useEffect,useCallback} from 'react'
import { Alert, Text } from 'react-native';
import { StyleSheet,Image, View,RefreshControl,ScrollView,TextInput,TouchableOpacity,TouchableHighlight} from 'react-native';
import { Avatar,Button, Card, Title, Paragraph,IconButton,Searchbar } from 'react-native-paper';
import Loader from './Loader';
import { SafeAreaView } from 'react-native-safe-area-context';

const ActivityE = ({navigation}) => {
  const [Data, setData] = useState([]);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = React.useState(false);

  const onChangeSearch = query => setSearchQuery(query);
  const wait = (timeout) => {
    return new Promise(resolve => setTimeout(resolve, timeout));
  }
    const [currentDate, setCurrentDate] = useState('');
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    let newDate = new Date()
        useEffect(() => {
          var date = new Date().getDate(); //Current Date
          var month = months[new Date().getMonth() ]; //Current Month
          var year = new Date().getFullYear(); //Current Year
          var hours = new Date().getHours(); //Current Hours
          var min = new Date().getMinutes(); //Current Minutes
          var sec = new Date().getSeconds(); //Current Seconds
          setCurrentDate(
            date + '/' + month + '/' + year 
            + ' ' + hours + ':' + min + ':' + sec
          );
          fetchData();
        }, []);
        const requestOptionsD = {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' }
      };


      const handleClick = async (id,key) => {
        fetch('http://192.168.1.17:8080/api/deleteactivity/'+id, requestOptionsD)
           .then(response => response.json())
           .then(data => console.log(data));
       delete Data[key];
       alert('activity deleted')
       setRefreshing(true);
       wait(100).then(() => setRefreshing(false));
     };



       const fetchData= React.useCallback(async () => {
        setRefreshing(true);

          fetch('http://192.168.1.17:8080/api/activities')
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

        /*async function fetchDataById(id) {
          setLoading(true);
            fetch(`http://192.168.43.75:8080/api/activity/${id}`)
              .then((response) => response.json())
              .then((responseJson) => {
                
                console.log(responseJson)
                setFetchdata(responseJson); 

                setLoading(false);  
  
              })
              .catch((error) => {
                console.error(error);
               });
               setRefreshing(true);
         wait(100).then(() => setRefreshing(false));
  
          }*/
        return (
          <ScrollView refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={fetchData} />
          } >

          <View style={{ justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row', flex: 1}}>
          <View>
          </View>
          
          <View style={styles.container}>
          <Text style={styles.textStyle}>
            {currentDate}
          </Text>
          
          <TouchableOpacity style={styles.loginBtn}>
            <Button style={styles.loginText} onPress={() =>navigation.navigate('AddAct')}>Ajouter</Button>
          </TouchableOpacity>
 
     {Data.map((l,i) => (
          <Card key={i} style={styles.card}>
            <Text style={styles.text}>{l.id}</Text>
            <Text style={styles.paragraph}>
              {l.nameActivite}
            </Text>
            <Image source={{ uri : l.imageActivite}} style={{ width: 90, height: 90,marginLeft:111}} />
            <View style={{ flexDirection: 'row',}}>
            <TouchableHighlight style={[styles.button, styles.view]} onPress={()=> handleClick(l.id,i)}>
                    <Image style={styles.icon} source={require('./trash.png')} />
                 
                  </TouchableHighlight>
          
                  <TouchableHighlight style={[styles.button, styles.profile]} onPress={() => navigation.navigate('UpdateActivity',{
              paramKey:l,
            })}>

      

                    <Image style={styles.icon} source={require('./edit.png')} />
                  </TouchableHighlight>

                    </View>
                    
          </Card>
              ))}
                    
        </View>
        
          </View>
          </ScrollView>
    );
        
};
/*<Text style={styles.label}>Nom </Text>
    <TextInput
            style={styles.input}
            onChangeText={nameActivite => setNameActivite(nameActivite)}
            value={nameActivite}
          />
      
    <View style={styles.screen}>
      <View style={styles.buttonContainer}>
        <Button onPress={showImagePicker} title="Select an image" />
        <Button onPress={openCamera} title="Open camera" />
      </View>

      <View style={styles.imageContainer}>
        {
          pickedImagePath !== '' && <Image
            source={{ uri: pickedImagePath }}
            style={styles.image}
          />
        }
      </View>
      <View style={styles.button}>
        <Button
          style={styles.buttonInner}
          color
          title="Ajouter"
          onPress={AddActivity}
        />
      </View>
    </View>
*/
export default ActivityE;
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
      paddingRight:20  },

    paragraph: {
      fontSize: 18,
      fontWeight: 'bold',
      textAlign: 'center',
      color:'#FFC0F0'
    },
    
  buttonInner:{
    fontWeight: 'bold',
    fontSize: 150,
    justifyContent: 'center',
  },
  button: {
    marginTop: 40,
    color: 'white',
    height: 40,
    backgroundColor: '#ec5990',
    borderRadius: 4,
  },
    text: {
      fontSize: 10,
      fontWeight: 'bold',
      textAlign: 'right',
      marginRight:5,
      color:'#FFC0F0'
    },
    card:{
        marginTop:30
    },
         inputView: {
        backgroundColor: "#E1E1E1",
        borderRadius: 30,
        width: "70%",
        height: 45,
        marginBottom: 20,
        alignItems: "center",
      },
      
      TextInput: {
        height: 50,
        flex: 1,
        padding: 10,
        marginLeft: 20,
        backgroundColor: "#F5F0FF",
        borderRadius: 30,
        width: "70%",
        height: 45,
        marginBottom: 20,
        alignItems: "center",
      },
      forgot_button: {
        height: 30,
        marginBottom: 30,
      },
      loginBtn:
 {
   width:"50%",
   borderRadius:25,
   backgroundColor:"#FFC0F0",
   marginTop:20
 },
 icon:{
   width:20,
   height:20,
 },button: {
  height:35,
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius:10,
  width:50,
  marginRight:5,
  marginTop:5,
},view: {
  backgroundColor: "#eee",
  marginLeft:10
},  profile: {
  backgroundColor: "#FFC0F0",
},
message: {
  backgroundColor: "#228B22",
},
  label: {
    fontWeight: 'bold',
    margin: 20,
    marginLeft: 0,
  },input: {
    backgroundColor:'#C4C4C4C4',
    height: 40,
    padding: 10,
    borderRadius: 20

  },
});