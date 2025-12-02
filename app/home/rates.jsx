import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity, TextInput } from "react-native";
import { db } from "../../firebase/firebase_config";
import { collection, onSnapshot } from "firebase/firestore";
import CountryFlag from "react-native-country-flag";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

// Branches
const branches = [
  { id: "airport", name: "Abeid Amani International Airport", location: "Terminal 1, Arrivals Hall", icon: "airplane" },
  { id: "nungwi", name: "Nungwi Branch", location: "Nungwi Beach Road", icon: "sunny" },
  { id: "forodhani", name: "Forodhani Branch", location: "Forodhani Gardens, Stone Town", icon: "business" },
  { id: "paje", name: "Paje Branch", location: "Paje Beach Center", icon: "umbrella" },
];

// Minimal currency data
const currencyData = {
  USD: { country: "US", name: "US Dollar", color: "#10b981" },
  EUR: { country: "EU", name: "Euro", color: "#3b82f6" },
  GBP: { country: "GB", name: "British Pound", color: "#8b5cf6" },
  AED: { country: "AE", name: "UAE Dirham", color: "#f59e0b" },
  SAR: { country: "SA", name: "Saudi Riyal", color: "#06b6d4" },
  KES: { country: "KE", name: "Kenyan Shilling", color: "#ef4444" },
  UGX: { country: "UG", name: "Ugandan Shilling", color: "#84cc16" },
  CAD: { country: "CA", name: "Canadian Dollar", color: "#f97316" },
  ZAR: { country: "ZA", name: "South African Rand", color: "#6366f1" },
  INR: { country: "IN", name: "Indian Rupee", color: "#ec4899" },
  CNY: { country: "CN", name: "Chinese Yuan", color: "#14b8a6" },
  JPY: { country: "JP", name: "Japanese Yen", color: "#64748b" },
};

const BranchCard = ({ branch, onSelect, isLast }) => (
  <TouchableOpacity
    style={[styles.branchCard, isLast && styles.lastBranchCard]}
    onPress={() => onSelect(branch.id)}
  >
    <View style={styles.branchCardContent}>
      <View style={styles.branchIconContainer}>
        <View style={styles.branchIconBackground}>
          <Ionicons name={branch.icon} size={24} color="#ef4444" />
        </View>
      </View>
      <View style={styles.branchInfo}>
        <Text style={styles.branchName}>{branch.name}</Text>
        <Text style={styles.branchLocation}>{branch.location}</Text>
      </View>
      <View style={styles.arrowContainer}>
        <Ionicons name="chevron-forward" size={20} color="#64748b" />
      </View>
    </View>
    <View style={styles.cardDivider} />
    <View style={styles.branchFooter}>
      <Text style={styles.viewRatesText}>View Exchange Rates</Text>
      <View style={styles.ratesBadge}>
        <Text style={styles.ratesBadgeText}>Live</Text>
      </View>
    </View>
  </TouchableOpacity>
);

export default function RatesScreen() {
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [rates, setRates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (!selectedBranch) return;

    setLoading(true);
    const ref = collection(db, "branches", selectedBranch, "rates");
    const unsubscribe = onSnapshot(
      ref,
      (snapshot) => {
        const data = [];
        snapshot.forEach((doc) => data.push({ id: doc.id, ...doc.data() }));
        setRates(data);
        setLoading(false);
      },
      (err) => {
        console.error("Failed to fetch rates:", err);
        setRates([]);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, [selectedBranch]);

  const TableHeader = () => (
    <View style={styles.tableHeader}>
      <View style={styles.currencyHeader}>
        <Text style={styles.headerText}>CURRENCY</Text>
      </View>
      <View style={styles.ratesHeader}>
        <Text style={styles.headerText}>BUY</Text>
        <Text style={styles.headerText}>SELL</Text>
      </View>
    </View>
  );

  const formatRate = (rate) => parseFloat(rate).toFixed(2);

  const handleBranchSelect = (branchId) => setSelectedBranch(branchId);
  const handleBackToBranches = () => {
    setSelectedBranch(null);
    setRates([]);
    setSearch("");
  };

  const filteredRates = rates.filter((item) => {
    const code = item.currency.toUpperCase();
    const name = currencyData[code]?.name?.toLowerCase() || "";
    return code.includes(search.toUpperCase()) || name.includes(search.toLowerCase());
  });

  if (!selectedBranch) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Exchange Rates</Text>
          <Text style={styles.subtitle}>Select a branch to view live rates</Text>
        </View>
        <View style={styles.branchesListContainer}>
          <FlatList
            data={branches}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.branchesList}
            showsVerticalScrollIndicator={false}
            renderItem={({ item, index }) => (
              <BranchCard
                branch={item}
                onSelect={handleBranchSelect}
                isLast={index === branches.length - 1}
              />
            )}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBackToBranches}>
          <Ionicons name="arrow-back" size={20} color="#3b82f6" />
          <Text style={styles.backButtonText}>All Branches</Text>
        </TouchableOpacity>
        <Text style={styles.branchTitle}>
          {branches.find((b) => b.id === selectedBranch)?.name}
        </Text>
        <Text style={styles.subtitle}>Live currency rates</Text>
      </View>

      <TextInput
        style={styles.searchInput}
        placeholder="Search currency code or name"
        value={search}
        onChangeText={setSearch}
      />

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#ef4444" />
          <Text style={styles.loadingText}>Loading rates...</Text>
        </View>
      ) : (
        <View style={styles.tableContainer}>
          <TableHeader />
          <FlatList
            data={filteredRates}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.tableContent}
            showsVerticalScrollIndicator={false}
            renderItem={({ item, index }) => {
              const currencyCode = item.currency;
              const currencyInfo = currencyData[currencyCode] || {
                country: "UN",
                name: currencyCode,
                color: "#6b7280",
              };

              return (
                <TouchableOpacity
                  onPress={() =>
                    router.push({
                      pathname: "/home/calculator",
                      params: {
                        currencyCode,
                        buy: item.buy.toString(),
                        sell: item.sell.toString(),
                        currencyName: currencyInfo.name,
                        branchId: selectedBranch,
                        branchName: branches.find((b) => b.id === selectedBranch)?.name || "",
                      },
                    })
                  }
                >
                  <View style={[styles.tableRow, index % 2 === 0 && styles.tableRowEven]}>
                    <View style={styles.currencyColumn}>
                      <CountryFlag isoCode={currencyInfo.country} size={24} style={styles.flag} />
                      <View style={styles.currencyInfo}>
                        <Text style={styles.currencyCode}>{currencyCode}</Text>
                        <Text style={styles.currencyName}>{currencyInfo.name}</Text>
                      </View>
                    </View>
                    <View style={styles.ratesColumn}>
                      <Text style={[styles.rateValue, styles.buyValue]}>{formatRate(item.buy)}</Text>
                      <Text style={[styles.rateValue, styles.sellValue]}>{formatRate(item.sell)}</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            }}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
    paddingTop: 20,
  },
  header: {
    paddingHorizontal: 24,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
    marginBottom: 20,
  },
  title: { fontSize: 28, fontWeight: "700", fontFamily: "Poppins_700Bold", color: "#1e293b", textAlign: "center", letterSpacing: -0.5, marginTop: 8 },
  branchTitle: { fontSize: 24, fontWeight: "700", fontFamily: "Poppins_700Bold", color: "#1e293b", textAlign: "center", letterSpacing: -0.5, marginTop: 8 },
  subtitle: { fontSize: 16, color: "#64748b", textAlign: "center", marginTop: 8, fontWeight: "500", fontFamily: "Poppins_500Medium" },
  backButton: { flexDirection: "row", alignItems: "center", alignSelf: "flex-start", marginBottom: 10, paddingVertical: 4, paddingHorizontal: 8, borderRadius: 8 },
  backButtonText: { color: "#3b82f6", fontSize: 16, fontWeight: "600", fontFamily: "Poppins_600SemiBold", marginLeft: 4 },
  branchesListContainer: { flex: 1, paddingHorizontal: 20 },
  branchesList: { paddingBottom: 20 },
  branchCard: { backgroundColor: "white", borderRadius: 16, marginBottom: 16, padding: 20, shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 12, elevation: 5, borderWidth: 1, borderColor: "#f1f5f9" },
  lastBranchCard: { marginBottom: 0 },
  branchCardContent: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  branchIconContainer: { marginRight: 16 },
  branchIconBackground: { width: 50, height: 50, borderRadius: 25, backgroundColor: "#fef2f2", justifyContent: "center", alignItems: "center", borderWidth: 2, borderColor: "#fee2e2" },
  branchInfo: { flex: 1 },
  branchName: { fontSize: 18, fontWeight: "700", fontFamily: "Poppins_700Bold", color: "#1e293b", marginBottom: 4 },
  branchLocation: { fontSize: 14, fontWeight: "400", fontFamily: "Poppins_400Regular", color: "#64748b" },
  arrowContainer: { marginLeft: 8 },
  cardDivider: { height: 1, backgroundColor: "#f1f5f9", marginBottom: 12 },
  branchFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  viewRatesText: { fontSize: 14, fontWeight: "600", fontFamily: "Poppins_600SemiBold", color: "#3b82f6" },
  ratesBadge: { backgroundColor: "#dcfce7", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  ratesBadgeText: { fontSize: 12, fontWeight: "600", fontFamily: "Poppins_600SemiBold", color: "#16a34a" },
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center", paddingHorizontal: 24 },
  loadingText: { marginTop: 16, color: "#64748b", fontSize: 16, fontWeight: "500", fontFamily: "Poppins_500Medium" },
  tableContainer: { flex: 1, marginHorizontal: 20, backgroundColor: "white", borderRadius: 16, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 12, elevation: 3, overflow: "hidden", marginBottom: 20 },
  tableHeader: { flexDirection: "row", backgroundColor: "#f8fafc", paddingVertical: 16, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: "#e2e8f0" },
  currencyHeader: { flex: 1.5 },
  ratesHeader: { flex: 1, flexDirection: "row", justifyContent: "space-between" },
  headerText: { fontSize: 12, fontWeight: "600", fontFamily: "Poppins_600SemiBold", color: "#475569", letterSpacing: 0.5, textTransform: "uppercase" },
  tableContent: { paddingBottom: 16 },
  tableRow: { flexDirection: "row", alignItems: "center", paddingVertical: 16, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: "#f8fafc" },
  tableRowEven: { backgroundColor: "#fafbfc" },
  currencyColumn: { flex: 1.5, flexDirection: "row", alignItems: "center", gap: 12 },
  flag: { borderRadius: 4 },
  currencyInfo: { flex: 1 },
  currencyCode: { fontSize: 16, fontWeight: "600", fontFamily: "Poppins_600SemiBold", color: "#1e293b", marginBottom: 2 },
  currencyName: { fontSize: 13, fontWeight: "400", fontFamily: "Poppins_400Regular", color: "#64748b" },
  ratesColumn: { flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  rateValue: { fontSize: 15, fontWeight: "600", fontFamily: "Poppins_600SemiBold", fontVariant: ["tabular-nums"] },
  buyValue: { color: "#059669" },
  sellValue: { color: "#dc2626" },
  searchInput: {
    backgroundColor: "white",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 16,
    fontFamily: "Poppins_400Regular",
    marginHorizontal: 20,
    marginBottom: 12,
  },
});
