import { Link } from "expo-router";
import { ScrollView } from "react-native";
import Card from "./components/Card";
import CusButton from "./components/CusButton";
import Header from "./components/Header";

export default function Index() {
  return (
    <ScrollView >
        <Header title="Inpormasi"/>

        <Card title="Context of Index" no={2} subTitle="berhasil"/>

      <Link href="/informasi" asChild>
        <CusButton title="Go to Informasi Page" onPress={ () => { console.log("Button Pressed"); } } />
    </Link>
    </ScrollView>
   
  );
}