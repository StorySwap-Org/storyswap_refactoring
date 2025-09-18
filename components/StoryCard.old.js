import { Text, View } from "react-native";

export default function StoryCardOld(props) {
  return (
    <View style={{ padding: 10, margin: 10, backgroundColor: "#eee" }}>
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>{props.title}</Text>
      <Text>{props.author}</Text>
    </View>
  );
}
