
 import React,{useEffect,useState} from 'react';
 import {View,Image,Text,StyleSheet,ScrollView,TouchableOpacity} from 'react-native';
import { useNavigation } from '@react-navigation/native';
 
 const FicheEnfantD = ({route,navigation}) => {
  useEffect(() => {
    fetchDataById(id)
  }, []);
  async function fetchDataById(id) {
      fetch(`http://192.168.1.20:8080/api/user/${idParent}`)
        .then((response) => response.json())
        .then((responseJson) => {
          
          console.log(responseJson)
         
      
          setFetchdata(responseJson); 
  
         
  
        })
        .catch((error) => {
          console.error(error);
         });
         for (let key in fetchdata) {
          setNomP(fetchdata.nom[key])
          setPrenomP(fetchdata.prenom[key])
        }
  
    }
    const [fetchdata,setFetchdata] = useState([]);

    const [nomp,setNomP] = useState("");
    const [prenomp,setPrenomP] = useState("");

    const [nom, setnom] = React.useState(route.params.paramKey.nom );
    const [prenon, setprenon] =React.useState(route.params.paramKey.prenon );
    const [dateNaissance, setdateNaissance] = React.useState(route.params.paramKey.dateNaissance );
    const [numInscription, setnumInscription] = React.useState(route.params.paramKey.numInscription );
    const [allergie, setallergie] = React.useState(route.params.paramKey.allergie );
    const [typeAllergie, settypeAllergie] = React.useState(route.params.paramKey.typeAllergie );
    const [description, setdescription] = React.useState(route.params.paramKey.description );
    const [idParent, setidParent] =  React.useState(route.params.paramKey.idParent );
    const [imageEnfant, setimageEnfant] = React.useState(route.params.paramKey.imageEnfant );
    const [id, setId] =  React.useState(route.params.paramKey.id );

 
  return (
    <ScrollView>
      <View style={{ justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row', flex: 1}}>
  
        <View>
        </View>
      <View style={styles.container}>
    
        <View  style={styles.box}>
        <View style={[styles.card, styles.profileCard]}> 
        
          <Image style={styles.avatar}     source={{uri: imageEnfant}} />
          <Text  style={styles.name}>{nom} {prenon}</Text>
        </View> 

          <Text style={styles.cardTittle}>Information : {id}</Text>   
          <Text>Parent : {fetchdata.nom} {fetchdata.prenom}</Text>   
          <Text>Num Inscription : {numInscription}</Text>   
          <Text>Date de naissance : {dateNaissance}</Text>

          <Text> Allergie : {allergie}</Text> 
          <Text>Type d'allergie : {typeAllergie}</Text>  
          <Text>Description : {description} </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Health',{paramKey:id})}><Image style={styles.icon}     source={require('./heart-beat.png')}
></Image></TouchableOpacity>
        </View>
        

            
      </View>
      </View>
    </ScrollView>
  );

}
 export default FicheEnfantD;


 const styles = StyleSheet.create({
  container:{
    flex:1,
    padding:10,
    backgroundColor : "#DCDCDC"
  },
  cardTittle:{
    color:"#808080",
    fontSize:22,
    marginBottom:5,
  },
  avatar:{
    width:150,
    height:150,
    borderRadius: 40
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
  icon:{
    width:40,
    height:40,
    marginLeft:280
  },
  card:{
    backgroundColor: "#FFFFFF",
    borderRadius:10,
    padding:10,
    height:100,
    marginTop:10,
    borderRadius: 10,
  },
  card2:{
    backgroundColor: "#FFFFFF",
    borderRadius:10,
    padding:10,
    height:150,
    marginTop:10,
    borderRadius: 10,
  },
  profileCard:{
    height:200,
    alignItems: 'center',
    marginTop:20,
  },
  name:{
    marginTop:10,
    fontSize:22,
    color:"black",
  },
  photosContainer:{
    flexDirection: 'row',
    flexWrap: 'wrap',
    height: 'auto',
  },
  photosCard:{
    marginTop:10,
  },
  photo:{
    width:113,
    height:113,
    marginTop:5,
    marginRight:5,
    borderRadius: 10,
  },
  box: {
    padding:20,
    marginTop:5,
    marginBottom:5,
    backgroundColor: 'white',
    borderRadius: 20,
  },
});

