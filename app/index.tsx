import { Link } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

interface Pokemon {
  name: string;
  image: string;
  imageBack: string;
  types: PokemonType[];
}

interface PokemonType {
  type: {
    name: string;
    url: string;
  };
}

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

export default function Index() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchData() {
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=30"
      );
      const data = await response.json();

      const detailPokemon = await Promise.all(
        data.results.map(async (pokemon: any) => {
          const res = await fetch(pokemon.url);
          const data = await res.json();

          return {
            name: pokemon.name,
            image: data.sprites.front_default,
            imageBack: data.sprites.back_default,
            types: data.types,
          };
        })
      );
      const shuffled = detailPokemon.sort(() => Math.random() - 0.5);

      setPokemons(shuffled);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#2A2B4D" />
        <Text>Loading Pokémons...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Pokédex</Text>
        <Text style={styles.subtitle}>
          Search for a Pokémon by name or National Pokédex number
        </Text>
      </View>

      <FlatList
        data={pokemons}
        keyExtractor={(item) => item.name}
        numColumns={2}
        columnWrapperStyle={{ gap: 15 }}
        contentContainerStyle={styles.grid}
        renderItem={({ item: p }) => (
          <Link
            style={[
              styles.card,
              {
                backgroundColor:
                  colorsByType[p.types[0].type.name] + 50 || "#ccc",
              },
            ]}
            href={{
              pathname: "/pokemonDetails/[name]",
              params: { name: p.name },
            }}
            asChild
          >
            <Pressable>
              <Image source={{ uri: p.image }} style={styles.image} />
              <Text style={styles.name}>{p.name}</Text>
              <Text style={styles.type}>{p.types[0].type.name}</Text>
            </Pressable>
          </Link>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingTop: 40,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    color: "#2A2B4D",
    fontSize: 26,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#A4A9AF",
    fontSize: 16,
    fontWeight: "500",
    marginTop: 5,
  },
  grid: {
    paddingBottom: 80,
    gap: 16,
  },
  card: {
    flex: 1,
    borderRadius: 16,
    padding: 10,
    alignItems: "center",
    // marginBottom: 16,
  },
  image: {
    width: 200,
    height: 200,
    resizeMode: "contain",
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    textTransform: "capitalize",
    marginTop: 8,
  },
  type: {
    fontSize: 16,
    color: "#333",
    textTransform: "capitalize",
  },
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
