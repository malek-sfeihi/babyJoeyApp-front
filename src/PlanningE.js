import React, {useState,useEffect}from 'react'
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  TouchableHighlight,
  TouchableOpacity,
  Image, ScrollView,RefreshControl

} from 'react-native';
 
const PlanningE = ({navigation}) =>
 {
  const [Data, setData] = useState([]);

  const [searchQuery, setSearchQuery] = React.useState('');
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = React.useState(false);
  const onChangeSearch = query => setSearchQuery(query);
  useEffect(() => {
  }, []);
  const [fetchdata,setFetchdata] = useState([]);
  async function fetchData() {
   
    fetch('http://192.168.1.17:8080/api/plannings')
      .then((response) => response.json())
      .then((responseJson) => {
        console.log(responseJson)
        setData(responseJson);    
           
       
      })
      .catch((error) => {
        console.error(error);
      });
  }
  const requestOptionsD = {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' }
};
const handleClick = async (id,key) => {
  fetch('http://192.168.1.17:8080/api/deleteplanning/'+id, requestOptionsD)
     .then(response => response.json())
     .then(data => console.log(data));
 delete Data[key];
 alert('plannnig deleted')
       setRefreshing(true);
       wait(100).then(() => setRefreshing(false));
 
};

const wait = (timeout) => {
  return new Promise(resolve => setTimeout(resolve, timeout));
}

async function fetchDataById(id) {
  setLoading(true);
    fetch('http://192.168.1.17:8080/api/planning/'+id)
      .then((response) => response.json())
      .then((responseJson) => {
        
        console.log(responseJson)
        setFetchdata(responseJson); 

       

      })
      .catch((error) => {
        console.error(error);
       });
 

  }
  async function fetchDataByIdEnfant(id_enfant) {
    setLoading(true);
      fetch('http://192.168.1.17:8080/api/enfant/'+id_enfant)
        .then((response) => response.json())
        .then((responseJson) => {
          
          console.log(responseJson)
          setFetchdata(responseJson); 
        })
        .catch((error) => {
          console.error(error);
         });
    }

  const [currentDate, setCurrentDate] = useState('');
  useEffect(() => {
    var date = new Date().getDate(); //Current Date
    var month = new Date().getMonth() + 1; //Current Month
    var year = new Date().getFullYear(); //Current Year
    var hours = new Date().getHours(); //Current Hours
    var min = new Date().getMinutes(); //Current Minutes
    var sec = new Date().getSeconds(); //Current Seconds
    setCurrentDate(
      date + '/' + month + '/' + year 
      + ' ' + hours + ':' + min + ':' + sec
    );
  }, []);
  
 
  return (
  
    
<ScrollView refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={fetchData} />
          } >

    <View style={{ justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row', flex: 1}}>


     <View style={styles.container}>
       
           <View style={styles.timeContainer}>
                      <Image style={styles.iconData} source={{uri: 'https://img.icons8.com/color/96/3498db/calendar.png'}}/>
                      <Text style={styles.time}>{currentDate}</Text>
            </View>
         

       <View style={styles.button2}>
     <Button
       style={styles.buttonInner}
       color
       title="Ajouter"
       onPress={() =>navigation.navigate('ListEnfantPlannigE')}
     />
   </View>
       
   
<View>
     {Data.map((l,i)=> (

                <TouchableOpacity key={i} style={styles.card} onPress={() => navigation.navigate('UpdatePlanningE', {paramKey:l})}>

              <Image style={styles.image} source={{uri: l.imageEnfant}}/>
              <View style={styles.cardContent}>
              <Text style={styles.date}>{l.date}</Text>              

              <Text style={styles.name}>{l.nomEnfant}  {l.prenomEnfant} </Text>              

              <View style={styles.timeContainer}>
              <Image style={styles.iconData} source={{uri: 'https://img.icons8.com/color/96/3498db/clock.png'}}/>
                <Text style={styles.name}>Heure d'arrivée: {l.dateariveplanning}</Text>
                </View>
                <View style={styles.timeContainer}>
                <Image style={styles.iconData} source={{uri: 'https://img.icons8.com/color/96/3498db/clock.png'}}/>
                <Text style={styles.name}>Heure de sotie : {l.datedepartplanning}</Text>
                </View>
                <View style={styles.buttons}>
               <TouchableHighlight style={[styles.button, styles.view]} onPress={()=> handleClick(l.id,i)} >
               <Image style={styles.icon} source={{ uri: 'https://img.icons8.com/color/trash' }} />
               </TouchableHighlight>

              </View> 
              </View>
            </TouchableOpacity>

      ))}
     
      </View>
     </View>
     </View>
     </ScrollView>
  );
}
export default PlanningE;
const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      },
      box: {
        padding:20,
        marginTop:5,
        marginBottom:5,
        backgroundColor: 'white',
        borderRadius: 20,
      },
      time:{
          fontSize:13,
          color: "#808080",
          marginTop: 5
        },
        
        iconData:{
          width:15,
          height:15,
          marginTop:5,
          marginRight:5
        },
        timeContainer:{
          flexDirection:'row'
        },
  
    button2: {
      marginTop: 40,
      color: 'white',
      height: 40,
      backgroundColor: '#FFC0F0',
      borderRadius: 9,
    },
    
    boxContent: {
      flex:1,
      
      alignItems: 'flex-start',
      marginLeft:10,
    },
    title:{
      fontSize:18,
      color:"#151515",
    },
    description:{
      fontSize:15,
      color: "#646464",
    },
    buttons:{
      flexDirection: 'row',
    },
    view1:{
      flexDirection: 'row'
    },
    button: {
      height:35,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius:10,
      width:50,
      marginRight:5,
      marginTop:5,
    },
    icon:{
      width:20,
      height:20,
    },
    formContent:{
      flexDirection: 'row',
      marginTop:30,
      
    },
    inputContainer: {
        borderBottomColor: '#F5FCFF',
        backgroundColor: '#FFFFFF',
        borderRadius:30,
        borderBottomWidth: 1,
        height:45,
        flexDirection: 'row',
        alignItems:'center',
        flex:1,
        margin:10,
    },
  
    iconBtnSearch:{
      alignSelf:'center'
    },
    inputs:{
        height:45,
        marginLeft:16,
        borderBottomColor: '#FFFFFF',
        flex:1,
    },
    view: {
      backgroundColor: "#eee",
    },
    forgot_button: {
      height: 30,
      marginBottom: 30,
    },
    loginBtn:{
     width:"50%",
    borderRadius:25,
     backgroundColor:"#FFC0F0",
     marginTop:20
  },
  
  cardContent : {
      marginLeft:5,
      marginTop:5
    },
    image: {
      width:80,
      height:80,
      borderRadius:45,
    },
  
  
  
    card:{
      shadowColor: '#00000021',
      borderRadius:20,
      shadowOffset: {
        width: 0,
        height: 10,
      },
      shadowOpacity: 0.37,
      shadowRadius: 7.49,
      elevation: 12,
  
      marginVertical: 10,
      marginHorizontal:20,
      backgroundColor:"white",
      flexBasis: '46%',
      padding: 4,
      flexDirection:'row'
    },
  name:{
      fontSize:10,
      flex:1,
      alignSelf:'center',
      color:"#008080",
      fontWeight:'bold'
    },
    position:{
      fontSize:14,
      flex:1,
      alignSelf:'center',
      color:"#696969"
    },
    about:{
      marginHorizontal:10
    },
  
    followButton: {
      marginTop:10,
      height:35,
      width:50,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius:30,
      backgroundColor: "#00BFFF",
    },
  
  });