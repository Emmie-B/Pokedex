import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const colorsByType: Record<string, string> = {
  grass: "#78C850",
  fire: "#F08030",
  water: "#6890F0",
  electric: "#F8D030",
  ice: "#98D8D8",
  rock: "#B8A038",
  ground: "#E0C068",
  flying: "#A890F0",
  poison: "#A040A0",
  psychic: "#F85888",
  bug: "#A8B820",
  fighting: "#C03028",
  ghost: "#705898",
  normal: "#A8A878",
  dragon: "#7038F8",
  steel: "#B8B8D0",
  fairy: "#EE99AC",
  dark: "#705848",
};

export default function PokemonDetailView() {
  const { name } = useLocalSearchParams();

  const [pokemon, setPokemon] = useState<any>();

  async function fetchDetail() {
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
      const data = await res.json();

      setPokemon(data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchDetail();
  }, []);

  if (!pokemon) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text>Loading {name}...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* <Text style={styles.title}>{pokemon.name.toUpperCase()}</Text> */}
      <View
        style={{
          backgroundColor: colorsByType[pokemon.types[0].type.name] + 50,
          borderRadius: 20,
          padding: 10,
          margin: 10,
        }}
      >
        <Image
          source={{
            uri: pokemon.sprites.front_default,
          }}
          style={{ width: 350, height: 450, resizeMode: "contain" }}
        />
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>Types:</Text>
        {pokemon.types.map((t: any) => (
          <Text key={t.type.name} style={styles.infoText}>
            • {t.type.name}
          </Text>
        ))}
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>Abilities:</Text>
        {pokemon.abilities.map((a: any) => (
          <Text key={a.ability.name} style={styles.infoText}>
            • {a.ability.name}
          </Text>
        ))}
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>Stats:</Text>
        {pokemon.stats.map((s: any) => (
          <Text key={s.stat.name} style={styles.infoText}>
            {s.stat.name}: {s.base_stat}
          </Text>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
  },
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textTransform: "capitalize",
    marginBottom: 20,
  },
  image: {
    width: 200,
    height: 200,
    resizeMode: "contain",
  },
  infoBox: {
    marginTop: 20,
    width: "100%",
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },
  infoText: {
    fontSize: 16,
    marginLeft: 10,
  },
});
