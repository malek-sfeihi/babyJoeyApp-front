import {  Text,StyleSheet,Pressable,Image } from 'react-native'
import React from 'react'
import Add from './Delete.png'

const Deletebtn = ({onPress,text,type="PRIMARY"}) => {
  return (
    <Pressable onPress={onPress} 
    style={[styles.container,styles[`container_${type}`]]}>
      <Text style={[styles.text, styles[`text_${type}`]]}>{text}</Text>
      <Image style={styles.ImageDownload} source={Add}  resizeMode="contain"></Image>
    </Pressable>
  )
}
const styles = StyleSheet.create({
    container:{

        borderRadius:5,
        marginBottom:5,
        alignItems:'center',
        justifyContent:'center',
        width:40,
        height:40,
        left:'87%', 
      
       
    },

    container_PRIMARY:{
    },

    container_TERTIARY:{},

    text:{
        fontWeight:'bold',
        color:'white',
    },

    text_TERTIARY:{
        color:'#3871F3',
    },

    ImageDownload:{
        width:30,
        height:30,
        bottom:8
       
    }
})
export default Deletebtn