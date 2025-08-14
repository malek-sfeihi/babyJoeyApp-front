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
const ListMedcin = ({navigation}) =>
 {
  const [Data, setData] = useState([]);

  const [searchQuery, setSearchQuery] = React.useState('');
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = React.useState(false);
  const onChangeSearch = query => setSearchQuery(query);
  useEffect(() => {
    fetchData();
  }, []);
  const [fetchdata,setFetchdata] = useState([]);
  async function fetchData() {
   
    fetch('http://192.168.1.20:8080/api/users')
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
  fetch('http://192.168.1.20:8080/api/deleteuser/'+id, requestOptionsD)
     .then(response => response.json())
     .then(data => console.log(data));
 delete Data[key];
 alert('utilisateur ajouter avec succée')
       setRefreshing(true);
       wait(100).then(() => setRefreshing(false));
 
};

const wait = (timeout) => {
  return new Promise(resolve => setTimeout(resolve, timeout));
}

async function fetchDataById(id) {
  setLoading(true);
    fetch('http://192.168.1.20:8080/api/user/'+id)
      .then((response) => response.json())
      .then((responseJson) => {
        
        console.log(responseJson)
        setFetchdata(responseJson); 

       

      })
      .catch((error) => {
        console.error(error);
       });
 

  }
  
 
  return (
  
    
<ScrollView refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={fetchData} />
          } >

    <View style={{ justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row', flex: 1}}>


     <View style={styles.container}>
     

       <View style={styles.button2}>
     <Button
       style={styles.buttonInner}
       color
       title="Ajouter"
       onPress={() =>navigation.navigate('AddParent')}
     />
   </View>
       
     <View style={styles.formContent}>
       <View style={styles.inputContainer}>
         <Image style={[styles.icon, styles.inputIcon]} source={{uri: 'https://png.icons8.com/search/androidL/100/000000'}}/>
         <TextInput style={styles.inputs}
             placeholder="Recherche ..."
             underlineColorAndroid='transparent'
             onChangeText={onChangeSearch}
             value={searchQuery}
             //onChangeText={(name_address) => this.setState({name_address})}
             />
       </View>
     </View>
<View>
     {Data.map((l,i)=> (
 /*      
<View  key={i} style={styles.box}>
<TouchableOpacity onPress={() => navigation.navigate('CompteDetailParent',{
              paramKey:l,
            })}>  
<View style={styles.view1}>

<Image style={styles.image}      source={require('./icon1.png')}
 />

           <Text style={styles.description}>{l.nom} {l.prenom}</Text>

           </View>
             <View style={styles.buttons}>
               <TouchableHighlight style={[styles.button, styles.view]} onPress={()=> handleClick(l.id,i)} >
               <Image style={styles.icon} source={{ uri: 'https://img.icons8.com/color/trash' }} />
               </TouchableHighlight>

               <TouchableHighlight style={[styles.button, styles.profile]} onPress={() =>navigation.navigate('UpdateCompte', {paramKey:l})}>
               <Image style={styles.icon} source={{ uri: 'https://img.icons8.com/color/edit' }} />
               </TouchableHighlight>

              
            
  </View>          
             </TouchableOpacity>
                </View>*/
                <TouchableOpacity key={i} style={styles.card} onPress={() => navigation.navigate('CompteDetailMedcin',{paramKey:l,})}>
              <Image style={styles.image} source={require('./iconu.jpg')}/>
              <View style={styles.cardContent}>
                <Text style={styles.name}>{l.nom} {l.prenom}</Text>
                <View style={styles.buttons}>
               <TouchableHighlight style={[styles.button, styles.view]} onPress={()=> handleClick(l.id,i)} >
               <Image style={styles.icon} source={{ uri: 'https://img.icons8.com/color/trash' }} />
               </TouchableHighlight>

               <TouchableHighlight style={[styles.button, styles.view]} onPress={() =>navigation.navigate('UpdateCompte', {paramKey:l})}>
               <Image style={styles.icon} source={{ uri: 'https://img.icons8.com/color/edit' }} />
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
export default ListMedcin;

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
    fontSize:18,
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