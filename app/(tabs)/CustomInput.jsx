import  React, {useState} from 'react';
import {View,Text,StyleSheet, TextInput} from 'react-native';

const CustomInput = ({value,onTextChange,placeholder,label,style}) => {

    return(

        <View style={[styles.container,style]}>
            {/* labelss for showing name */}
           {label &&  <Text style={styles.label}>{label}</Text>}

            <TextInput
            style={styles.input}
            value={value}
            onChangeText={onTextChange}
            placeholder={placeholder}
            placeholderTextColor="#7E7E7E"

            />

        </View>

    );
};

const styles=StyleSheet.create({
    container:{
        //flex:2,
        flexDirection:'column',
        alignItems:'flex-start',
        borderRadius:10,
       //backgroundColor:'yellow',
        paddingHorizontal:10,
        width:'100%'
    },
    input:{
        //flex:1,
        width:'100%',
        fontSize:15,
        paddingHorizontal:10,
        paddingVertical:10,
        backgroundColor:'#F5F5F5'
    },
    label:{
        fontSize:16,
        fontWeight:800,
        color:'black',
        alignItems:'flex-start',
        marginTop:5
    }

});

export default CustomInput;