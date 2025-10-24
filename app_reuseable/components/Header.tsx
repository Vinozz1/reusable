import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  return (
    <View style={StyleHeader.ContainerHeader}>
      <Text style={StyleHeader.Text}>- -{title}- -</Text>
    </View>
  );
};

export default Header;

export const StyleHeader = StyleSheet.create({
  ContainerHeader: {
    backgroundColor: "#12e1b4ff",
    padding: 20,
    alignItems: "center",
  },
  Text: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#959595ff",
  },
});