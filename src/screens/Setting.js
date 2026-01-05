import { View, Text,StyleSheet } from 'react-native'
import React from 'react'

const Setting = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Setting</Text>
    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    
  },
    text: {
    fontSize: 40,
    color: 'blue',
  },
});

export default Setting