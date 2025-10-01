import { View, Text } from 'react-native'
import React from 'react'
import { useSelector } from 'react-redux'
import { useNavigation } from '@react-navigation/native'
const Show = () => {

    const Navigation = useNavigation();

    const post = useSelector(state=>state.user);

  return (
    <View>
      <Text>Show</Text>
    </View>
  )
}

export default Show