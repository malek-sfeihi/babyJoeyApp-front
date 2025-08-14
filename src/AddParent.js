import React, {useState, useRef,useEffect, createRef}from 'react'
import { Text, View, StyleSheet, Button, Alert ,ScrollView,Keyboard} from 'react-native';
import {TextInput} from 'react-native-paper';
import RNPickerSelect from 'react-native-picker-select';

import { useForm, Controller } from 'react-hook-form';
import Constants from 'expo-constants';

import { NavigationContainer } from '@react-navigation/native';
const AddParent = ({navigation}) =>
 {

const [passwordVisible, setPasswordVisible] = useState(true);

  
const [username, setUsername] = useState("");
const [nom, setNom] = useState("");
const [email, setEmail] = useState("");
const [prenom, setPrenom] = useState("");
const [numtel, setNumtel] = useState("");
const [password, setPassword] = useState("");
const [roles, setRole] = useState("")
const passwordInputRef = createRef();





const ajouteCompte = async () => 

   {
      /*let formData = new FormData();
      formData.append('username',username );
      formData.append('nom', nom);
      formData.append('prenom', prenom);
      formData.append('email', email);
      formData.append('password', password);
      formData.append('numtel', numtel);
      formData.append('roles', roles);*/
     
      let res = await fetch('http://192.168.1.20:8080/api/auth/signup', {
      method: 'POST', //Request Type
      headers: { 'Content-Type': 'application/json' },
      body:JSON.stringify({ username:username,password:password,nom:nom,prenom:prenom,email:email,numtel:numtel,roles:roles})

      //body: formData
      
    }).then(response => response.json())
    .then(data => {

      // this is the data we get after putting our data, do whatever you want with this data
      console.log(JSON.stringify(data))
      navigation.navigate('AddParent');
      alert(data);}
  );
    }
    const [emailValidError, setEmailValidError] = useState('');

    const handleValidEmail = val => {
      let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w+)+$/;
      
      if (val.length === 0) {
        setEmailValidError('email address must be enter');
      } else if (reg.test(val) === false) {
        setEmailValidError('enter valid email address');
      } else if (reg.test(val) === true) {
        setEmailValidError('');
      }
      };
      const [NomValidator, setNomValidator] = useState('');
      const [PrenomValidator, setPrenomValidator] = useState('');
      const [UsernameValidator, setUsernameValidator] = useState('');
      const [PasswordValidator, setPasswordValidator] = useState('');
      const [NumtelValidator, setNumtelValidator] = useState('');

      const InputNom = val => {
        if (val.length === 0){
          setNomValidator(' it cannot be empty');
        } else {
          setNomValidator('');
        }
        };

        const InputPrenom = val => {

          if (val.length === 0) {
            setPrenomValidator('it cannot be empty');
          } else {
            setPrenomValidator('');
          }
          };
          const InputUsername = val => {

            
            if (val.length === 0){
              setUsernameValidator(' it cannot be empty');
            } 
            };
            const InputPassword = val => {

              if (val.length === 0){
                setPasswordValidator(' it cannot be empty');
              } else {
                setPasswordValidator('');
              }
              };

              const InputNumTel = val => {

                if (val.length === 0){
                  setNumtelValidator(' it cannot be empty');
                } else {
                  setNumtelValidator('');
                }
                };

     
  

  return (
    
<ScrollView  >

<View style={{ justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row', flex: 1}}>
<View>

</View>

<View style={styles.container}>
    <View style={styles.container}>


     
          
             <Text style={styles.label}>Nom : </Text>
     
     <TextInput
       style={styles.input}
       placeholder="Entrer nom"
       returnKeyType="next"
       onChangeText={nom => {setNom(nom);InputNom(nom)}}
       //onChange={e => setNom(e.target.value)}
       value={nom}
     />
              {NomValidator ? <Text>{NomValidator}</Text> : null}


<Text style={styles.label}>Prénom :</Text>

     <TextInput
       style={styles.input}
       placeholder="Entrer prénom"
       returnKeyType="next"
       onChangeText={prenom => {setPrenom(prenom);InputPrenom(prenom)}}
      // onChange={e => setPrenom(e.target.value)}
       value={prenom}
     />
{PrenomValidator ? <Text>{PrenomValidator}</Text> : null}
<Text style={styles.label}>Nom d'utilisateur</Text>
<TextInput
            style={styles.input}
           
            placeholder="Entrer nom d'utilisateur"
            onChangeText={username => {setUsername(username);InputUsername(username)}}
           //onChange={e => setUsername(e.target.value)}
            value={username}
            returnKeyType="next"
            right={<TextInput.Icon name='account-outline' color='blue' />}


          />
             {UsernameValidator ? <Text>{UsernameValidator}</Text> : null}

      <Text style={styles.label}>Mot de passe :</Text>

          <TextInput
            style={styles.input}
           
            placeholder="Entrer mot de passe"
            onChangeText={password => {setPassword(password);InputPassword(password)}}
            //onChange={e => setPassword(e.target.value)}
            value={password}
            returnKeyType="next"
            ref={passwordInputRef}
    secureTextEntry={passwordVisible}
    onSubmitEditing={Keyboard.dismiss}
    blurOnSubmit={false}
            right={<TextInput.Icon color='blue' name={passwordVisible ? "eye" : "eye-off"} onPress={() => setPasswordVisible(!passwordVisible)} />}


          />
          {PasswordValidator ? <Text>{PasswordValidator}</Text> : null}


<Text style={styles.label}>Email :</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter email"
            onChangeText={email => {setEmail(email);
              handleValidEmail(email)}}
            //onChange={e => setEmail(e.target.value)}
            value={email}
            returnKeyType="next"
          />
      {emailValidError ? <Text>{emailValidError}</Text> : null}


       
      <Text style={styles.label}>Num de telephone :</Text>
    
          <TextInput
            style={styles.input}
            placeholder="Entrer num Tel"
            onChangeText={numtel => {setNumtel(numtel);InputNumTel(numtel)}}
            returnKeyType="next"
            blurOnSubmit={false}


           //onChange={e => setNumtel(e.target.value)}
            value={numtel}
            keyboardType = 'numeric'

          />
        {NumtelValidator ? <Text>{NumtelValidator}</Text> : null}

         <Text style={styles.label}>Role :</Text>
<RNPickerSelect  style={{
              inputAndroid: {
                backgroundColor: '#ec5990',
              },
              
            }}
            useNativeAndroidPickerStyle={false}
            placeholder={{label: 'Select a number or add another...',
            value: null,
            color: '#ec5990',}}
            onValueChange={roles => setRole(roles)}
            
            items={[  
                { label: 'admin', value: 'admin' },
                { label: 'enseignant', value: 'enseignant' },
                { label: 'docteur', value: 'docteur'},
                { label: 'parent', value: 'parent'},

            ]}
          />
<Text>
  {roles ? `My role is ${roles}` : "Please select a role"}
</Text>
      <View style={styles.button}>
        <Button
          style={styles.buttonInner}
          color
          title="Ajouter"
          onPress={ajouteCompte}
        />
      </View>
    </View>
    </View>
    </View>
    </ScrollView>
  
  );
}
export default AddParent ;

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