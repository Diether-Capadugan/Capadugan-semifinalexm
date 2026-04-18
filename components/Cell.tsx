import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { CellType } from "@/utils/boardUtils";

interface CellProps {
  cell: CellType;
  onPress: () => void;
}

export default function Cell({ cell, onPress }: CellProps) {
  const getCellColor = () => {
    if (!cell.revealed) return "#2d3748";
    if (cell.isBomb) return "#e53e3e";
    if (cell.count > 0) return "#4a5568";
    return "#1a202c";
  };

  const getTextColor = () => {
    if (cell.isBomb) return "#fff";
    const colors = ["#63b3ed", "#48bb78", "#ed8936", "#f56565", "#9f7aea", "#ed64a6", "#ecc94b", "#cbd5e0"];
    return colors[(cell.count - 1) % colors.length] || "#fff";
  };

  return (
    <TouchableOpacity
      style={[styles.cell, { backgroundColor: getCellColor() }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.text, { color: getTextColor() }]}>
        {cell.revealed ? (cell.isBomb ? "💣" : cell.count > 0 ? cell.count : "") : ""}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cell: {
    width: 32,
    height: 32,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    alignItems: "center",
    justifyContent: "center",
    margin: 1,
    borderRadius: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 2,
  },
  text: {
    fontSize: 14,
    fontWeight: "bold",
  },
});
