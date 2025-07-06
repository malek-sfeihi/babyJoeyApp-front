import { StyleSheet,SafeAreaView,View, Image,Text,useWindowDimensions,ScrollView,TextInput } from 'react-native'
import {Button,Card} from 'react-native-paper'
import { useState, useEffect } from 'react'
import { StatusBar } from 'expo-status-bar'
import {useForm,Controller} from 'react-hook-form'
import React from 'react'





const UpdateHealth = ({route})=> {
  const [username,setUsername]= useState('');

  const [currentDate, setCurrentDate] = useState('');
  const [currentDay, setCurrentDay] = useState('');
  const [currentMonth, setCurrentMonth] = useState('');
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
  }, []);


  const [Temperature,setTemperature]= React.useState(route.params.paramKey.temperature);
  const [dateVisite,setDateVisite]= React.useState(route.params.paramKey.dateVisite);
  const [Mouth,setMouth]= React.useState(route.params.paramKey.mouth);
  const [vaccin,setVaccin]= React.useState(route.params.paramKey.vaccin);
  const [ears,setEars]= React.useState(route.params.paramKey.ears);
  const [nose,setNose]= React.useState(route.params.paramKey.nose);
  const [Description,setDescription]= React.useState(route.params.paramKey.description);

const [id,setId]= React.useState(route.params.paramKey.id);

let formData = new FormData();
        formData.append('Temperature',Temperature);
        formData.append('dateVisite',dateVisite);
        formData.append('Mouth',Mouth);
        formData.append('vaccin',vaccin);
        formData.append('ears',ears)
        formData.append('nose',nose)
        formData.append('Description',Description)


const requestOptionsU = {
  method: 'PUT',

  body:formData}

const handleClickU = async (id) => {
  fetch(`http://192.168.1.17:8080/api/updatevisite/${id}`, requestOptionsU)
     .then(response => response.json())
     .then(data => {console.log(data)});
    
};


 
  return (
  
   
    <ScrollView >
    <View style={{ justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row', flex: 1}}>
          <View>
          </View>
          <View style={styles.container}>
          
       <View>
    <Image source={require('./steth.png')} style={{width:75,height:75,position:'absolute',borderRadius:20}} ></Image>
    <Text style={styles.title}>{dateVisite}</Text>
    <View style={{height:3,width:'74%' , backgroundColor: '#C4C4C4',marginTop:60}} /></View>
    <Card style={styles.card}>

    <View >
    <Image source={require('./temperature.png')} style={{width:50,height:50,position:'absolute'}}></Image>
    <Text style={{left:'15%',top:5,fontWeight:'bold',fontSize:15}}>Temperature :</Text>
    <TextInput onChangeText={Temperature => setTemperature(Temperature)}
            defaultValue={Temperature} placeholder='Write .........' style={{left:55,fontSize:16}}></TextInput> 
    </View>
    <View style={styles.view}>
    <Image source={require('./mouth.png')} style={{width:50,height:50,position:'absolute',left:'20%',top:'32%'}}></Image>
    <Text style={{left:'35%',top:5,fontWeight:'bold',fontSize:15}}>Bouche :</Text>
    <TextInput onChangeText={Mouth => setMouth(Mouth)}
            defaultValue={Mouth} placeholder='Write........' style={{left:138,fontSize:16}}></TextInput> 
    </View>
    <View style={styles.view1}>
    <Image source={require('./ear.png')} style={{width:50,height:50,position:'absolute',left:7,top:'45%'}}></Image>
    <Text style={{left:'20%',top:10,fontWeight:'bold',fontSize:15}}>Oreilles:</Text>
    <TextInput onChangeText={ears => setEars(ears)}
            defaultValue={ears} placeholder='Write .........' style={{left:69,fontSize:16}}></TextInput> 
    </View >
    <View style={styles.view1}>
    <Image source={require('./nose.png')} style={{width:50,height:50,position:'absolute',left:'20%',top:'85%'}}></Image>
    <Text style={{left:'35%',top:15,fontWeight:'bold',fontSize:15}}>Nez :</Text>
    <TextInput onChangeText={nose => setNose(nose)}
            defaultValue={nose} placeholder='Write.........' style={{left:138,fontSize:16}}></TextInput>
    </View>
    <View style={styles.view1}>
    <Image source={require('./injection.png')} style={{width:50,height:50,position:'absolute',left:7,top:'70%'}}></Image>
     <Text style={{left:'20%',top:20,fontWeight:'bold',fontSize:15}}>Vaccins :</Text>
     <TextInput onChangeText={vaccin => setVaccin(vaccin)}
            defaultValue={vaccin} placeholder='Write ........' style={{left:73,fontSize:16,top:7}}></TextInput> 
     </View>
     <View style={styles.view1}>
    <Image source={require('./notes.png')} style={{width:50,height:50,position:'absolute',left:7,marginTop:50}}></Image>
    <Text style={{left:'20%',top:35,fontWeight:'bold',fontSize:15}}>Description :</Text>
     <TextInput onChangeText={Description => setDescription(Description)}
            defaultValue={Description} placeholder='...............' style={{left:73,fontSize:16,top:40}}></TextInput> 
     </View>
     <View style={styles.buttonInner}>
     <Button  onPress={()=> {handleClickU(id)}}>Add</Button>
     </View>
     </Card>
     </View>
     </View>
     </ScrollView>
    
  )
}

export default UpdateHealth;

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
    

    title:{
      fontSize:12,
     left:'30%',
      color:'black',
      fontFamily:'Roboto',
      marginTop:20
     
      },
      card:{
        marginTop:20,
        height :700,
      },
      view:{
        marginTop:50,
      },
      view1:{
        marginTop: 40,
       },
      buttonInner:{
        marginTop: 70,
        color: 'white',
        height: 40,
        backgroundColor: '#ec5990',
        borderRadius: 4,     
        width: 200,
        marginLeft:80
      },

     

    
     
   

   
    
  });


