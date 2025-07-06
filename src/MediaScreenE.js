import React, {useState,useEffect}from 'react'
 
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  Alert,
  ScrollView,
  FlatList
  ,RefreshControl
} from 'react-native';
import { Video, AVPlaybackStatus } from 'expo-av'

import { Button, Card, Title, Paragraph,IconButton,Searchbar } from 'react-native-paper';

  const MediaScreenE = ({navigation}) =>{

  const [Data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = React.useState(false);
  
  useEffect(() => {
    fetchData();
  }, []);
  const [fetchdata,setFetchdata] = useState([]);
  async function fetchData() {
   
    fetch('http://192.168.1.17:8080/api/medias')
      .then((response) => response.json())
      .then((responseJson) => {
        console.log(responseJson)
        setData(responseJson);    
           
       
      })
      .catch((error) => {
        console.error(error);
      });
  }
  const video = React.useRef(null);
  const requestOptionsD = {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' }
};
  const handleClick = async (id,key) => {
    fetch('http://192.168.1.17:8080/api/deletemedia/'+id, requestOptionsD)
       .then(response => response.json())
       .then(data => console.log(data));
   delete Data[key];
   alert('media supprimer')
        
   
  };

  const [status, setStatus] = React.useState({});

    return (
      <ScrollView>
       <View style={{ justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row', flex: 1}}>
       <NavScreenE></NavScreenE>

      <View style={styles.container}>
        
      <TouchableOpacity style={styles.loginBtn}>
            <Button style={styles.loginText} onPress={() =>navigation.navigate('AddMedia')}>Add</Button>
          </TouchableOpacity>
        <View>
      {Data.map((l,i)=> (

<Card key={i} style={styles.card}>
      

<Image source={{ uri : l.gallerie}} style={styles.cardImage}  />
<View style={styles.cardHeader}>
<Text style={styles.title}>{l.titre}</Text>
                    <Text style={styles.description}>{l.description}</Text>
                  </View>
                  <View style={styles.timeContainer}>
                      <Image style={styles.iconData} source={{uri: 'https://img.icons8.com/color/96/3498db/calendar.png'}}/>
                      <Text style={styles.time}>{l.date}</Text>
                    </View>
                    <View style={styles.cardFooter}>
                    <View style={styles.socialBarContainer}>
                    <View style={styles.socialBarSection}>
                    <TouchableOpacity style={styles.socialBarButton} onPress={() => navigation.navigate('MediaDetailE',{paramKey:l})} >
                        <Image style={styles.icon} source={{uri: 'https://img.icons8.com/more'}}/>
                        <Text style={styles.socialBarLabel}> Plus</Text>
                      </TouchableOpacity>
                      <TouchableOpacity style={styles.socialBarButton} onPress={()=> handleClick(l.id,i)} >
                        <Image style={styles.icon} source={{uri: 'https://img.icons8.com/trash'}}/>
                        <Text style={styles.socialBarLabel}> Supprimer</Text>
                      </TouchableOpacity>
                      </View>
                      </View>

                    </View>
{/*<Video
        ref={video}
        style={styles.video}
        source={{
          uri: l.video,
        }}
        useNativeControls
        resizeMode="contain"
        isLooping
        onPlaybackStatusUpdate={status => setStatus(() => status)}
      />*/}
<View style={{ flexDirection: 'row',}}>


        </View>
        
</Card>
  ))}
                    
                    
                    </View>
                  </View>
                </View>
                </ScrollView>    

    );
      };

export default  MediaScreenE ;

const styles = StyleSheet.create({
  textStyle: {
      fontSize: 10,
      color: '#F18062',
      marginLeft:180,
      fontFamily:'sans-serif',
      fontStyle:'italic',
      backgroundColor:"#FFF6DA"
  }, 
  loginBtn:
  {
    width:"50%",
    borderRadius:25,
    backgroundColor:"#FFC0F0",
    marginTop:20
  },
  icon: {
    width:25,
    height:25,
  },
  socialBarButton:{
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  socialBarlabel: {
    marginLeft: 8,
    alignSelf: 'flex-end',
    justifyContent: 'center',
  },
  cardFooter:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12.5,
    paddingBottom: 25,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 1,
    borderBottomRightRadius: 1,
    backgroundColor:"#EEEEEE",
  },  
  socialBarContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    flex: 1
  },
  socialBarSection: {
    justifyContent: 'center',
    flexDirection: 'row',
    flex: 1,
  },
  title:{
    fontSize:18,
    flex:1,
    textAlign:'center',
    color:'purple'
  }, 
  description:{
    fontSize:15,
    color:"#888",
    flex:1,
    marginTop:5,
    marginBottom:5,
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
  cardImage:{
    flex: 1,
    height: 150,
    width: null,
  },
buttonInner:{
  fontWeight: 'bold',
  fontSize: 150,
  justifyContent: 'center',
},
video: {
  alignSelf: 'center',
  width: 320,
  height: 200,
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
  card:{
    shadowColor: '#00000021',
    shadowOffset: {
      width: 2
    }},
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
timeContainer:{
  flexDirection:'row'
},
  });