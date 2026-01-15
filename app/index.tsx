import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";

export default function Index() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);

  useEffect(() => {
    const fetchPokemons = async () => {
      try {
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
        const data = await res.json();
        setPokemons(data.results);
        //console.log(data);
      } catch (error) {
        console.error("Error fetching posts:", error);
      }
    };
    fetchPokemons();
  }, []);
  return (
    <ScrollView style={{ padding: 20, backgroundColor: "#f9f9f9" }}>
      <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 20 }}>
        Pokemons {pokemons.length}
      </Text>

      {pokemons.map((p, i) => (
        <View key={i} >
          <Text
            style={{
              fontSize: 18,
              marginBottom: 10,
              textTransform: "capitalize",
            }}
          >
            {p.name}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}
