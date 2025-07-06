
 import React,{useEffect,useState} from 'react';
 import {View,Image,Text,StyleSheet,ScrollView,TouchableOpacity} from 'react-native';
import { useNavigation } from '@react-navigation/native';
 
 const FicheEnfantP = ({navigation,route}) => {
  useEffect(() => {
    fetchEnfantById(id)

  }, []);
  const [id, setId] =  React.useState(route.params.paramKey );
  
  async function fetchEnfantById(id) {
    fetch(`http://192.168.1.17:8080/api/enfant/${id}`)
      .then((response) => response.json())
      .then((responseJson) => {
        
        console.log(responseJson)
       
    
        setEnfant(responseJson); 
       

      })
      .catch((error) => {
        console.error(error);
       });

  }


  const [Enfant,setEnfant] = useState([]);

  
     return (
       <ScrollView>
  <View  style={StylesContext.containerImage}>
         <Image style={styles.bgImage} source={require('./fond.jpg')}></Image>
         <View style={styles.bottomContainer}>
           <Image style={styles.profile} source={{uri : Enfant.imageEnfant}} />
           <Text style={styles.name}>{Enfant.nom} {Enfant.prenon} </Text>
           <Text style={styles.date}>{Enfant.dateNaissance}</Text>
   
 <View style={styles.ButtonHealth}>
 <TouchableOpacity  activeOpacity={0.5}  onPress={() => navigation.navigate('HealthP',{paramKey:Enfant.id})} >
     <Image source={require('./cardiogram.png')} style={styles.ImageIconStyle}  />    
 </TouchableOpacity></View>
 
 <TouchableOpacity style={styles.ButtonMeals} activeOpacity={0.5} onPress={() => navigation.navigate('Meals')} >
     <Image source={require('./knife-and-fork.png')} style={styles.ImageIconStyle} /> 
 </TouchableOpacity>
 
 <TouchableOpacity style={styles.ButtonDocs} activeOpacity={0.5}  onPress={() => navigation.navigate('Payment',{paramKey:Enfant.idParent})} >
     <Image source={require('./google-docs.png')} style={styles.ImageIconStyle} 
     />    
 </TouchableOpacity>
 <View style={styles.combain}>
 <TouchableOpacity style={styles.ButtonA} activeOpacity={0.5}  onPress={() => navigation.navigate('Act')} >
     <Image source={require('./running-test.png')} style={styles.ImageIconStyle} 
     />    
 </TouchableOpacity>
 </View>
 <TouchableOpacity style={styles.ButtonC} activeOpacity={0.5}  onPress={() => navigation.navigate('Comment')} >
     <Image source={require('./speech-bubble.png')} style={styles.ImageIconStyle} 
     />    
 </TouchableOpacity>
 <TouchableOpacity style={styles.ButtonM} activeOpacity={0.5}  onPress={() => navigation.navigate('MediaScreenP')} >
     <Image source={require('./cam.png')} style={styles.ImageIconStyle} 
     />    
 </TouchableOpacity>
 <TouchableOpacity style={styles.ButtonT} activeOpacity={0.5}  onPress={() => navigation.navigate('ListPlanningP',{paramKey:Enfant.id})} >
     <Image source={require('./time.png')} style={styles.ImageIconStyle} 
     />    
 </TouchableOpacity>

 <View style={styles.InsideContainer}>
    <Text style={{color:'#000000',position:'absolute',left:70,fontSize:20}} >  Information </Text>
    <Text style={{color:'purple',position:'absolute',left:10,fontSize:15,top:40}} >Allergie: {Enfant.allergie} </Text>
    <Text style={{color:'purple',position:'absolute',left:10,fontSize:15,top:70}} >Type Allergie: {Enfant.typeAllergie} </Text>
    <Text style={{color:'purple',position:'absolute',left:10,fontSize:15,top:100}} >NumInscripion: 000{Enfant.numInscription} </Text>
    <Text style={{color:'purple',position:'absolute',left:10,fontSize:15,top:130}} >Description:{Enfant.description} </Text>


    </View>
 </View>
</View>
        </ScrollView>
 
     )
 }
 export default FicheEnfantP;
 const styles = StyleSheet.create({
     container:{
         flex:1,
         backgroundColor:'red',
         justifyContent:'center',
         alignItems:'center',
         
 
     },
     bgImage:{
         flex:1,
         position:'absolute',
         width:'100%',
         height:'100%',
        
 
       
     },
     bottomContainer:{
       marginTop:"35%",
       height:"90%",
       width:400,
       backgroundColor:'white',
       borderTopStartRadius:50,
       borderBottomEndRadius:50,
       borderTopEndRadius:50,
       alignItems:'center',
     },
     profile:{
       height:120,
       width:120,
       borderRadius:25,
       bottom:"10%"
     },
     name:{
       fontSize:36,
       fontWeight:"400",
       bottom:"9%",
       color:"#FB2087",
       fontFamily:'Roboto',
       
     },
     date:{
       fontSize:20,
       fontWeight:"400",
       bottom:"9%",
       
     },
 
     ImageIconStyle:{
       width:40,
       height:40,
       
 
     },
     ButtonC:{
      backgroundColor: '#8E55FF',
      borderRadius:5,
      justifyContent:'center',
      alignItems:'center',
      borderRadius:70,
      width:70,
      height:70,
      marginTop:-70,
      marginRight:90

     },

     ButtonM:{
      backgroundColor: 'pink',
      borderRadius:5,
      justifyContent:'center',
      alignItems:'center',
      borderRadius:70,
      width:70,
      height:70,
      marginTop:-70,
marginLeft:120
     },
     ButtonT:{
      backgroundColor:'beige',
      borderRadius:5,
      justifyContent:'center',
      alignItems:'center',
      borderRadius:70,
      width:70,
      height:70,
      marginTop:-70,
      marginLeft:320

     },


     ButtonHealth:{
       backgroundColor:'#8E55FF',
       borderRadius:5,
       marginRight:'60%',
       marginTop:-50,
       justifyContent:'center',
       alignItems:'center',
       borderRadius:70,
       width:70,
       height:70
       
 
     },
 
     ButtonMeals:{
       backgroundColor:'#55FFBD',
       borderRadius:70,
       marginTop:'-17%',
       width:70,
       height:70,
       margin:10,
       justifyContent:'center',
       alignItems:'center',
       
 
 
     },
 
     ButtonDocs:{
       backgroundColor: '#FF9F40',
       borderRadius:5,
       justifyContent:'center',
       alignItems:'center',
       borderRadius:70,
       width:70,
       height:70,
       marginTop:'-20%',
       marginLeft:'60%'
    
     },
      
     ButtonA:{
      backgroundColor: '#FF9F40',
      borderRadius:5,
      justifyContent:'center',
      alignItems:'center',
      borderRadius:70,
      width:70,
      height:70,
      marginTop:20,
      marginRight:300
    },
     root: {
        alignItems: 'center',
  
    },
    InsideContainer: {
      height:50,
      width: 50,
      marginTop:40,
      paddingHorizontal:150,
      paddingVertical:150,
      backgroundColor: "white",
      borderColor:'#C4C4C4',
      borderWidth:2,
      borderRadius:8, 
    
    },

 
   
 })
 