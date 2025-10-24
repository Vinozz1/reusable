import { Link } from "expo-router";
import { ScrollView } from "react-native";
import Card from "./components/Card";
import CusButton from "./components/CusButton";
import Header from "./components/Header";

export default function Index() {
  return (
    <ScrollView >
        <Header title="HEADER TITLE..."/>

        <Card title="Context of Index" no={1} subTitle="Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero esse quia sunt culpa corporis quod ex aliquid illum a rem! Veritatis magnam quo consectetur maiores, saepe tempora dolor suscipit totam."/>

      <Link href="/informasi" asChild>
        <CusButton title="Go to Informasi Page" onPress={ () => { console.log("Button Pressed"); } } />
    </Link>
    </ScrollView>
   
  );
}