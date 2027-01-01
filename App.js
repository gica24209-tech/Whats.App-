
import React, { useState } from "react";
import {
  View, Text, TextInput,
  TouchableOpacity, Alert, StyleSheet
} from "react-native";
import { supabase } from "./lib/supabase";

export default function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function register() {
    setLoading(true);

    const { error } = await supabase.auth.signUp({
      email,
      password
    });

    setLoading(false);

    if (error) {
      Alert.alert("Eroare", error.message);
    } else {
      Alert.alert(
        "Whats.App Gold",
        "Verifică e-mailul pentru confirmarea contului!"
      );
    }
  }

  async function login() {
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    setLoading(false);

    if (error) {
      Alert.alert("Eroare", error.message);
    } else {
      Alert.alert("Whats.App", "Te-ai conectat!");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>Whats.App</Text>
      <Text style={styles.gold}>GOLD EDITION</Text>

      <Text style={styles.title}>Bine ai venit!</Text>

      <TextInput
        style={styles.input}
        placeholder="Adresa de e-mail"
        placeholderTextColor="#B9A36B"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Parola"
        placeholderTextColor="#B9A36B"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        style={styles.button}
        disabled={loading || !email || password.length < 6}
        onPress={register}
      >
        <Text style={styles.buttonText}>
          {loading ? "Se încarcă..." : "Creează cont"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.login}
        disabled={loading || !email || password.length < 6}
        onPress={login}
      >
        <Text style={styles.loginText}>Intră în cont</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#11100D"
  },
  logo: {
    color: "#D4AF37",
    fontSize: 36,
    fontWeight: "bold",
    textAlign: "center"
  },
  gold: {
    color: "#D4AF37",
    textAlign: "center",
    letterSpacing: 4,
    marginBottom: 45
  },
  title: {
    color: "white",
    fontSize: 24,
    marginBottom: 25,
    textAlign: "center"
  },
  input: {
    backgroundColor: "#29251B",
    color: "white",
    padding: 16,
    borderRadius: 12,
    marginBottom: 15
  },
  button: {
    backgroundColor: "#D4AF37",
    padding: 17,
    borderRadius: 12
  },
  buttonText: {
    color: "#11100D",
    fontWeight: "bold",
    textAlign: "center"
  },
  login: {
    padding: 17
  },
  loginText: {
    color: "#D4AF37",
    textAlign: "center"
  }
});
