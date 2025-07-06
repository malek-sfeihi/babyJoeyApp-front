
import React, { Component,useState,useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,Button
} from 'react-native';
const CompteDetailMedcin = ({route,navigation}) => {
      useEffect(() => {
      
      }, []);
      const [Data, setData] = useState([]);
      const [searchQuery, setSearchQuery] = React.useState('');
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = React.useState(false);
  const onChangeSearch = query => setSearchQuery(query);

  const[nom,setNom]= React.useState(route.params.paramKey.nom);
  const[prenom,setPrenom]= React.useState(route.params.paramKey.prenom);
  const[username,setUsername]=React.useState(route.params.paramKey.username)
  const[email,setEmail]=React.useState(route.params.paramKey.email)
  const [roles,setroles] = React.useState(route.params.paramKey.roles)

  const[numtel,setNumtel]= React.useState(route.params.paramKey.numtel)

  const [id,setId]= React.useState(route.params.paramKey.id);


    return (
      <ScrollView>
        <View style={{ justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row', flex: 1}}>
    
          <View>
         
          </View>
        <View style={styles.container}>
      
          <View  style={styles.box}>
          <View style={[styles.card, styles.profileCard]}> 
          
            <Image style={styles.avatar}     source={require('./iconu.png')} />
            <Text  style={styles.name}>{username}</Text>
          </View> 

            <Text style={styles.cardTittle}>Information :{id}</Text>   
            <Text> Nom:{nom}</Text>   
            <Text> Prenom: {prenom}</Text>  
            <View>
           
            </View>
            <Text> Num tel: {numtel}</Text> 
            <Text>Email : {email}</Text>  
            {roles.map((l,i)=> {
              return(
             <View key={i}>
             <Text>Role : {l.name}</Text>  
              </View>
              )
            })}
          </View>
          {roles.map((l,i)=> {
              return (
              l.name==="ROLE_PARENT" ? 
              <View style={styles.button} key={i}>
              <Button   color          style={styles.buttonInner}
 title='Ajouter Enfant' onPress={() => navigation.navigate('AddEnfant',{
                paramKey:id,
})}>   </Button>
 <Button   color          style={styles.buttonInner}
title='Ajouter facture' onPress={() => navigation.navigate('AddFacture',{
              paramKey:id,
})}>   </Button>
</View> :null


            )})}
        </View>
        </View>
      </ScrollView>
    );
 
}
export default CompteDetailMedcin ;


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
    flexDirection: 'row',
    justifyContent: 'space-around'
  },
  button: {
    marginTop: 40,
    color: 'white',
    height: 40,
    backgroundColor: '#ec5990',
    borderRadius: 4,
    flexDirection: 'row',
    justifyContent: 'space-around'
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
