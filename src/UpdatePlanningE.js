import React, {useState, useRef,useEffect, useContext}from 'react'
  import { Text, View, StyleSheet, TextInput, Button, ScrollView } from 'react-native';
  import { useForm, Controller } from 'react-hook-form';
  import Constants from 'expo-constants';
   
  import RNPickerSelect from 'react-native-picker-select';

    const UpdatePlanningE = ({route,navigation}) => {
    const [id,setId]= React.useState(route.params.paramKey.id);
    const [dateariveplanning, setdateariveplanning] = useState(route.params.paramKey.dateariveplanning);
    const [datedepartplanning, setdatedepartplanning] = useState(route.params.paramKey.datedepartplanning);
    const [id_enfant,setId_enfant]= React.useState(route.params.paramKey.id_enfant);
     
  
 
    const handleClickU = async (id)=>{
  
    let formData = new FormData();
      formData.append('id_enfant',id_enfant );
      formData.append('datedepartplanning', datedepartplanning);
      formData.append('dateariveplanning', dateariveplanning);
    
  
      const requestOptionsU = {
        method: 'PUT',
      
        body:formData}
        fetch(`http://192.168.1.17:8080/api/updateplanning/${id}`, requestOptionsU)
           .then(response => response.json())
           .then(data => {console.log(data)
           alert('planning modifié')
          navigation.navigate('PlanningE');});
         
  
  }
    
  
    return (
      <ScrollView>
      <View style={{ justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row', flex: 1}}>
        <View>
        <NavScreenE></NavScreenE>
        </View>

  
      <View style={styles.container}>
  
  
        <Text style={styles.label}>le  temps de sortie</Text>
         <TextInput
              style={styles.input}
              placeholder="temps Sortie 00h"
              defaultValue={datedepartplanning}
              onChangeText={datedepartplanning => setdatedepartplanning(datedepartplanning)}
        
            />
         
  
        <View style={styles.button}>
          <Button
            style={styles.buttonInner}
            color
            title="Ajouter le sortie"
            onPress={()=> {handleClickU(id)}}
        
          />
        </View>
      </View>
      </View>
      </ScrollView>
    
    );
  }
  export default UpdatePlanningE ;
  
  const styles = StyleSheet.create({
    text:{    
      fontWeight: 'bold',
      fontSize: 400,
      justifyContent: 'center',
      color: '#ec5990',
  },
    label: {
      fontWeight: 'bold',
      margin: 20,
      marginLeft: 0,
    },
    button: {
      marginTop: 40,
      color: 'white',
      height: 40,
      backgroundColor: '#ec5990',
      borderRadius: 4,
    },
    container: {
      flex: 1,
      paddingTop: Constants.statusBarHeight,
      padding: 8,
    
    },
    buttonInner:{
      fontWeight: 'bold',
      fontSize: 150,
      justifyContent: 'center',
    },
    input: {
      backgroundColor: 'white',
      height: 40,
      padding: 10,
      borderRadius: 20
    },
  });