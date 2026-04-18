import React from "react";
import { StyleSheet, View, ScrollView } from "react-native";
import { CellType } from "@/utils/boardUtils";
import Cell from "./Cell";

interface BoardProps {
  board: CellType[][];
  setBoard: React.Dispatch<React.SetStateAction<CellType[][]>>;
}

export default function Board({ board, setBoard }: BoardProps) {
  const revealCell = (r: number, c: number) => {
    const newBoard = board.map((row) => row.map((cell) => ({ ...cell })));
    newBoard[r][c].revealed = true;
    setBoard(newBoard);
  };

  return (
    <ScrollView 
      horizontal 
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContainer}
    >
      <View style={styles.board}>
        {board.map((row, r) => (
          <View key={r} style={styles.row}>
            {row.map((cell, c) => (
              <Cell key={c} cell={cell} onPress={() => revealCell(r, c)} />
            ))}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  board: {
    padding: 8,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "rgba(102, 126, 234, 0.3)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 8,
  },
  row: { 
    flexDirection: "row" 
  },
});
