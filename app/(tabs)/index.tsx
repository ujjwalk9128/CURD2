
import React from "react";
import { View, Text, StyleSheet, ImageBackground ,Image} from "react-native";
import CustomButton from "./CustomButton";
import { useNavigation } from "@react-navigation/native";
//import Create from "./Create";

const Index = () => {

  const  navigation = useNavigation();

  const handlePress = () => {

   // alert("navigation  occured");
    navigation.navigate('Create');
  };

  return (

    <ImageBackground
      source={require("./backgroundImage.png")}
      style={styles.backgroundImage}
      resizeMode="cover"
    >

      {/*  main container */}
      <View style={styles.container}>
  
         {/*  inside main continer this is logoconatiner for logo design */}
        <View style={styles.logoContainer}>
          <Image  source={require("./DmoLogo.png")}
          style={styles.logoImage}
          />
          <Text> Heigher Smarter , Faster....</Text>

        </View>


        {/* Button container (custom Button) */}

         <View style={styles.buttonConatiner}>
          <CustomButton
          title="Next" 
          onPress={handlePress} 
          />

         </View>


      </View>
    </ImageBackground>
  );

};


const styles = StyleSheet.create({
  backgroundImage:{
    flex:1
  },
  container: {
    flex: 1,
    // backgroundColor:'red'
    justifyContent:'space-between'
  },
  logoContainer:{
    alignItems:'center',
    marginTop:60,
    
    
  },
  logoImage:{
    height:200,
    width:200
  },
  buttonConatiner:{
    padding:30,
   // backgroundColor:'blue'
   
  },
});
export default Index;