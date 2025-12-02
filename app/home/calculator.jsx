import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Keyboard } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function CalculatorScreen() {
  const params = useLocalSearchParams();

  const currencyCode = params.currencyCode;
  const currencyName = params.currencyName || currencyCode;
  const branchName = params.branchName || "Unknown Branch";

  const buy = Number(params.buy);
  const sell = Number(params.sell);

  const [amount, setAmount] = useState("");
  const [result, setResult] = useState(null);
  const [selectedType, setSelectedType] = useState(null); // buy or sell

  const hasCurrencyData = currencyCode && currencyCode !== "undefined" && buy > 0 && sell > 0;

  const calculate = (type) => {
    Keyboard.dismiss();
    setSelectedType(type);
    const numericAmount = Number(amount);

    if (isNaN(numericAmount) || numericAmount <= 0) {
      setResult("Invalid amount");
      return;
    }

    if (type === "buy") setResult(numericAmount * buy);
    if (type === "sell") setResult(numericAmount * sell);
  };

  const clearCalculation = () => {
    setAmount("");
    setResult(null);
    setSelectedType(null);
  };

  if (!hasCurrencyData) {
    return (
      <View style={styles.container}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>💱</Text>
          <Text style={styles.emptyTitle}>No Currency Selected</Text>
          <Text style={styles.emptyMessage}>
            Please open Rates tab and select a currency to calculate exchange rates.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Currency Calculator</Text>
        <Text style={styles.subtitle}>Convert {currencyCode} to TZS</Text>
      </View>

      {/* Main Card */}
      <View style={styles.mainCard}>
        {/* Branch & Currency Info */}
        <View style={styles.infoSection}>
          <View style={styles.branchInfo}>
            <Text style={styles.branchLabel}>Branch</Text>
            <Text style={styles.branchName}>{branchName}</Text>
          </View>
          <View style={styles.currencyInfo}>
            <Text style={styles.currencyName}>{currencyName}</Text>
            <Text style={styles.currencyCode}>{currencyCode}</Text>
          </View>
        </View>

        {/* Rates */}
        <View style={styles.ratesSection}>
          <View style={styles.rateItem}>
            <Text style={[styles.rateLabel, styles.buyRate]}>BUY RATE</Text>
            <Text style={styles.rateValue}>{buy} TZS</Text>
          </View>
          <View style={styles.rateDivider} />
          <View style={styles.rateItem}>
            <Text style={[styles.rateLabel, styles.sellRate]}>SELL RATE</Text>
            <Text style={styles.rateValue}>{sell} TZS</Text>
          </View>
        </View>

        {/* Input */}
        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>Enter Amount in {currencyCode}</Text>
          <TextInput
            placeholder="0.00"
            placeholderTextColor="#9ca3af"
            keyboardType="decimal-pad"
            value={amount}
            onChangeText={setAmount}
            style={styles.input}
            selectionColor="#3b82f6"
          />
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonsSection}>
          <TouchableOpacity
            style={[
              styles.actionButton,
              styles.buyButton,
              selectedType === "buy" && styles.activeButton
            ]}
            onPress={() => calculate("buy")}
          >
            <Text style={[styles.actionButtonText, selectedType === "buy" && styles.activeButtonText]}>
              Calculate Buy
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.actionButton,
              styles.sellButton,
              selectedType === "sell" && styles.activeButton
            ]}
            onPress={() => calculate("sell")}
          >
            <Text style={[styles.actionButtonText, selectedType === "sell" && styles.activeButtonText]}>
              Calculate Sell
            </Text>
          </TouchableOpacity>
        </View>

        {/* Clear Button */}
        <TouchableOpacity style={styles.clearButton} onPress={clearCalculation}>
          <Text style={styles.clearButtonText}>Clear</Text>
        </TouchableOpacity>

        {/* Result */}
        {result !== null && (
          <View style={styles.resultCard}>
            <Text style={styles.resultTitle}>
              {selectedType === "buy" ? "Buying" : "Selling"} at {branchName}
            </Text>
            <Text style={styles.resultText}>
              {isNaN(result) ? "Invalid" : Number(result).toFixed(2)} TZS
            </Text>
            <Text style={styles.rateInfoText}>
              Rate: {selectedType === "buy" ? buy : sell} TZS per {currencyCode}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f3f4f6", padding: 20 },
  header: { alignItems: "center", marginBottom: 20 },
  title: { fontSize: 28, fontWeight: "700", color: "#1e3a8a" },
  subtitle: { fontSize: 16, fontWeight: "500", color: "#6b7280", marginTop: 4 },

  mainCard: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },

  infoSection: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20 },
  branchInfo: {},
  branchLabel: { fontSize: 12, fontWeight: "600", color: "#6b7280", marginBottom: 2 },
  branchName: { fontSize: 16, fontWeight: "700", color: "#1e3a8a" },
  currencyInfo: { alignItems: "flex-end" },
  currencyName: { fontSize: 18, fontWeight: "700", color: "#1e3a8a", marginBottom: 2 },
  currencyCode: {
    fontSize: 14,
    fontWeight: "600",
    color: "#ffffff",
    backgroundColor: "#3b82f6",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },

  ratesSection: {
    flexDirection: "row",
    backgroundColor: "#f3f4f6",
    borderRadius: 12,
    padding: 12,
    marginBottom: 20,
    justifyContent: "space-around",
  },
  rateItem: { alignItems: "center" },
  rateLabel: { fontSize: 12, fontWeight: "700" },
  buyRate: { color: "#ef4444" },
  sellRate: { color: "#3b82f6" },
  rateValue: { fontSize: 16, fontWeight: "700", color: "#374151" },
  rateDivider: { width: 1, backgroundColor: "#d1d5db" },

  inputSection: { marginBottom: 20 },
  inputLabel: { fontSize: 14, fontWeight: "600", color: "#374151", marginBottom: 6 },
  input: { borderWidth: 1, borderColor: "#d1d5db", borderRadius: 8, padding: 12, fontSize: 16 },

  buttonsSection: { flexDirection: "row", justifyContent: "space-between", marginBottom: 12 },
  actionButton: { flex: 1, padding: 12, borderRadius: 8, alignItems: "center", marginHorizontal: 4 },
  buyButton: { backgroundColor: "#fee2e2", borderColor: "#ef4444", borderWidth: 1 },
  sellButton: { backgroundColor: "#dbeafe", borderColor: "#3b82f6", borderWidth: 1 },
  activeButton: { backgroundColor: "#ef4444" },
  actionButtonText: { fontSize: 14, fontWeight: "600", color: "#374151" },
  activeButtonText: { color: "white" },

  clearButton: { padding: 8, alignItems: "center", marginBottom: 8 },
  clearButtonText: { fontSize: 14, color: "#6b7280" },

  resultCard: {
    marginTop: 12,
    backgroundColor: "#f3f4f6",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  resultTitle: { fontSize: 14, fontWeight: "600", color: "#6b7280", marginBottom: 6 },
  resultText: { fontSize: 20, fontWeight: "700", color: "#1e3a8a", marginBottom: 4 },
  rateInfoText: { fontSize: 12, fontStyle: "italic", color: "#6b7280" },

  emptyState: { flex: 1, justifyContent: "center", alignItems: "center", paddingHorizontal: 30 },
  emptyIcon: { fontSize: 36, marginBottom: 16 },
  emptyTitle: { fontSize: 20, fontWeight: "700", color: "#1e3a8a", marginBottom: 6, textAlign: "center" },
  emptyMessage: { fontSize: 14, color: "#6b7280", textAlign: "center", lineHeight: 20 },
});
