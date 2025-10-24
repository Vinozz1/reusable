import { StyleSheet, Text, View } from "react-native";

interface CardProps {
    title : string,
    no : number,
    subTitle : string,
    children? : React.ReactNode
}
const Card : React.FC< CardProps > = ( {title, no, subTitle, children} ) => {{
    return (
        <View style={ StyleCard.containerCard }>
            <Text style={ StyleCard.TextTittle }>
                 {no} - {title}
                  </Text>
            <Text style={{ color: "#ace8eaff"}} > {subTitle} </Text>
            {children}
        </View>
    );
  }
};
export default Card;

export const StyleCard = StyleSheet.create({
    containerCard: {
        backgroundColor: "rgba(189, 189, 189, 1)",
        margin: 20,
        padding: 15,
    },
    TextTittle: {
        fontSize: 20,
        fontWeight: "bold",
        color:"#ffffff"
    }
});