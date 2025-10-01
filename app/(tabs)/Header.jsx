import { View, Text, StyleSheet } from 'react-native'
import React from 'react'

const Header = ({title}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.textHeader}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 40,
    backgroundColor: '#064D8F',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  textHeader: {
     fontSize: 24,
    textAlign: 'center',
    color: 'white'
  }
})
export default Header;