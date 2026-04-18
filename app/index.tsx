import { CellType, generateBoard } from "@/utils/boardUtils";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Board from "../components/Board";

export default function App() {
  const [size, setSize] = useState<string>("10");
  const [bombs, setBombs] = useState<string>("6");
  const [board, setBoard] = useState<CellType[][]>(generateBoard(10, 10, 6));

  const regenerate = () => {
    const n = parseInt(size, 10);
    const b = parseInt(bombs, 10);
    if (!n || !b || isNaN(n) || isNaN(b)) return;
    const newBoard = generateBoard(n, n, b);

    const revealedBoard = newBoard.map((row) =>
      row.map((cell) => ({ ...cell, revealed: true })),
    );
    setBoard(revealedBoard);
  };

  return (
    <LinearGradient
      colors={["#0f0c29", "#302b63", "#24243e"]}
      style={styles.gradient}
    >
      <View style={styles.container}>
        <Text style={styles.title}>MINESWEEPER</Text>

        <Board board={board} setBoard={setBoard} />

        <View style={styles.inputContainer}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Grid Size</Text>
            <TextInput
              style={styles.input}
              value={size}
              onChangeText={setSize}
              keyboardType="numeric"
              placeholderTextColor="#888"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Bombs</Text>
            <TextInput
              style={styles.input}
              value={bombs}
              onChangeText={setBombs}
              keyboardType="numeric"
              placeholderTextColor="#888"
            />
          </View>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={regenerate}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={["#667eea", "#764ba2"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.buttonGradient}
          >
            <Text style={styles.buttonText}>REGENERATE</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 30,
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 2,
  },
  inputContainer: {
    flexDirection: "row",
    gap: 15,
    marginTop: 30,
    marginBottom: 20,
  },
  inputGroup: {
    alignItems: "center",
  },
  label: {
    color: "#a8b2d1",
    marginBottom: 8,
    fontSize: 14,
    fontWeight: "600",
    letterSpacing: 1,
  },
  input: {
    width: 80,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderWidth: 2,
    borderColor: "rgba(102, 126, 234, 0.5)",
    borderRadius: 12,
    padding: 12,
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  button: {
    width: "80%",
    borderRadius: 25,
    overflow: "hidden",
    shadowColor: "#667eea",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 8,
  },
  buttonGradient: {
    padding: 16,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
    letterSpacing: 2,
  },
});
