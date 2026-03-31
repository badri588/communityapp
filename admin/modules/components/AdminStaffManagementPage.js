import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
  TextInput,
  Alert,
  ActivityIndicator,
} from "react-native";
import { deleteStaff, getStaff, updateStaffStatus } from "../services/staffService";

export default function AdminStaffManagementPage() {
  const [staffList, setStaffList] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const loadStaff = async (searchText = "") => {
    try {
      setLoading(true);
      const data = await getStaff(searchText);
      setStaffList(data);
    } catch (error) {
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStaff();
  }, []);

  const handleApprove = async (id) => {
    try {
      await updateStaffStatus(id, "APPROVED");
      Alert.alert("Success", "Staff approved successfully");
      await loadStaff(search);
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  const handleReject = async (id) => {
    try {
      await updateStaffStatus(id, "REJECTED");
      Alert.alert("Success", "Staff rejected successfully");
      await loadStaff(search);
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  const handlePending = async (id) => {
    try {
      await updateStaffStatus(id, "PENDING");
      Alert.alert("Success", "Staff set to pending");
      await loadStaff(search);
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteStaff(id);
      Alert.alert("Success", "Staff deleted successfully");
      await loadStaff(search);
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Admin Staff Management</Text>
        <Text style={styles.subtitle}>
          Approve, reject, keep pending, and delete staff records.
        </Text>

        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search by name / department / shift"
          placeholderTextColor="#888"
          style={styles.searchInput}
        />

        <Pressable style={styles.searchBtn} onPress={() => loadStaff(search)}>
          <Text style={styles.searchBtnText}>Search</Text>
        </Pressable>

        {loading ? (
          <View style={styles.loader}>
            <ActivityIndicator size="large" color="#4F46E5" />
          </View>
        ) : staffList.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>No staff found</Text>
          </View>
        ) : (
          staffList.map((item) => (
            <View key={item.id} style={styles.card}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.meta}>Department: {item.department}</Text>
              <Text style={styles.meta}>Shift: {item.shift}</Text>
              <Text style={styles.meta}>Phone: {item.phone}</Text>
              <Text style={styles.status}>Status: {item.status}</Text>

              <View style={styles.btnRow}>
                <Pressable style={[styles.actionBtn, styles.approve]} onPress={() => handleApprove(item.id)}>
                  <Text style={styles.btnText}>Approve</Text>
                </Pressable>

                <Pressable style={[styles.actionBtn, styles.reject]} onPress={() => handleReject(item.id)}>
                  <Text style={styles.btnText}>Reject</Text>
                </Pressable>
              </View>

              <View style={styles.btnRow}>
                <Pressable style={[styles.actionBtn, styles.pending]} onPress={() => handlePending(item.id)}>
                  <Text style={styles.btnText}>Pending</Text>
                </Pressable>

                <Pressable style={[styles.actionBtn, styles.delete]} onPress={() => handleDelete(item.id)}>
                  <Text style={styles.btnText}>Delete</Text>
                </Pressable>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F8FAFC" },
  container: { padding: 18, paddingBottom: 40 },
  title: { fontSize: 24, fontWeight: "800", color: "#111827", marginBottom: 6 },
  subtitle: { fontSize: 14, color: "#6B7280", marginBottom: 18 },
  searchInput: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 15,
    color: "#111827",
  },
  searchBtn: {
    backgroundColor: "#4F46E5",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 16,
  },
  searchBtnText: { color: "#fff", fontWeight: "700" },
  loader: { marginTop: 40, alignItems: "center" },
  emptyBox: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    alignItems: "center",
  },
  emptyText: { color: "#6B7280" },
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  name: { fontSize: 17, fontWeight: "700", color: "#111827", marginBottom: 8 },
  meta: { fontSize: 14, color: "#374151", marginBottom: 4 },
  status: { fontSize: 14, fontWeight: "700", color: "#4F46E5", marginTop: 8, marginBottom: 12 },
  btnRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 8 },
  actionBtn: { flex: 0.48, paddingVertical: 12, borderRadius: 10, alignItems: "center" },
  approve: { backgroundColor: "#16A34A" },
  reject: { backgroundColor: "#DC2626" },
  pending: { backgroundColor: "#D97706" },
  delete: { backgroundColor: "#111827" },
  btnText: { color: "#fff", fontWeight: "700" },
});