import "react-native-url-polyfill/auto";
import { supabase } from "./lib/supabase";

import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView
} from "react-native";

export default function App() {
  const [search, setSearch] = useState("");

  const chats = [
    { id: "1", name: "Andrei", message: "Salut! Ce faci?", time: "21:30" },
    { id: "2", name: "Maria", message: "Ți-am trimis o poză ❤️", time: "20:45" },
    { id: "3", name: "Friends Group", message: "Ne vedem mâine!", time: "19:20" }
  ];

  const filtered = chats.filter(chat =>
    chat.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>Whats.App</Text>
        <Text style={styles.gold}>GOLD EDITION</Text>
        <Text style={styles.tagline}>
          One World. One Chat.
        </Text>
      </View>

      <TextInput
        style={styles.search}
        placeholder="Caută conversații..."
        placeholderTextColor="#B9A36B"
        value={search}
        onChangeText={setSearch}
      />

      <Text style={styles.title}>Conversațiile mele</Text>

      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.chat}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {item.name[0]}
              </Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.message}>
                {item.message}
              </Text>
            </View>

            <Text style={styles.time}>{item.time}</Text>
          </TouchableOpacity>
        )}
      />

      <View style={styles.nav}>
        <Text style={styles.navItem}>Chats</Text>
        <Text style={styles.navItem}>Groups</Text>
        <Text style={styles.navItem}>Status</Text>
        <Text style={styles.navItem}>Calls</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#11100D",
    paddingHorizontal: 20
  },
  header: {
    alignItems: "center",
    paddingVertical: 30
  },
  logo: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#D4AF37"
  },
  gold: {
    color: "#E8C65A",
    letterSpacing: 5,
    marginTop: 5
  },
  tagline: {
    color: "#B9B2A0",
    marginTop: 10
  },
  search: {
    backgroundColor: "#29251B",
    borderRadius: 15,
    padding: 15,
    color: "white",
    marginBottom: 25
  },
  title: {
    color: "#D4AF37",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15
  },
  chat: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 17,
    borderBottomWidth: 1,
    borderBottomColor: "#40351D"
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#D4AF37",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13
  },
  avatarText: {
    color: "#11100D",
    fontSize: 20,
    fontWeight: "bold"
  },
  name: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16
  },
  message: {
    color: "#B9B2A0",
    marginTop: 5
  },
  time: {
    color: "#D4AF37",
    fontSize: 12
  },
  nav: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: "#40351D"
  },
  navItem: {
    color: "#D4AF37",
    fontWeight: "bold"
  }
});
