import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function CusButton({ 
    title, 
    onPress,
 }: {
    title: string;
    onPress: () => void;
 }) {
  return (
    <View style={{ flex:1, alignItems: "center"}} >
        <TouchableOpacity 
        style={{ backgroundColor: "#67f56cff", padding:10, width:200 }} 
        onPress={onPress}   
        >
      <Text>{title}</Text>
    </TouchableOpacity>
    </View>   
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#4CAF50",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
  },
});