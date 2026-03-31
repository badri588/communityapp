import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
  Alert,
  RefreshControl,
} from "react-native";
import { getSystemHealthDashboard } from "../services/systemHealthService";

export default function AdminSystemHealthPage() {
  const [dashboard, setDashboard] = useState({
    summary: {
      uptime: "0%",
      apiResponse: "0ms",
      storageUsed: "0%",
      activeUsers: 0,
    },
    components: [],
    jobs: [],
  });

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadSystemHealth = async () => {
    try {
      setLoading(true);
      const data = await getSystemHealthDashboard();
      setDashboard(data);
    } catch (error) {
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    try {
      setRefreshing(true);
      const data = await getSystemHealthDashboard();
      setDashboard(data);
    } catch (error) {
      Alert.alert("Error", error.message);
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadSystemHealth();
  }, []);

  const stats = [
    { value: dashboard.summary.uptime, label: "Uptime", hint: "System stable" },
    { value: dashboard.summary.apiResponse, label: "API Response", hint: "Live" },
    { value: dashboard.summary.storageUsed, label: "Storage", hint: "Capacity usage" },
    { value: String(dashboard.summary.activeUsers), label: "Active Users", hint: "Current load" },
  ];

  if (loading) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.loaderWrap}>
          <ActivityIndicator size="large" color="#4F46E5" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <Text style={styles.title}>Admin System Health</Text>
        <Text style={styles.subtitle}>
          Monitor backend components and scheduled system jobs.
        </Text>

        <View style={styles.statsWrap}>
          {stats.map((item, index) => (
            <View key={index} style={styles.statCard}>
              <Text style={styles.statValue}>{item.value}</Text>
              <Text style={styles.statLabel}>{item.label}</Text>
              <Text style={styles.statHint}>{item.hint}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Component Status</Text>
          {dashboard.components.length === 0 ? (
            <Text style={styles.emptyText}>No components found.</Text>
          ) : (
            dashboard.components.map((item) => (
              <View key={item.id} style={styles.rowItem}>
                <Text style={styles.name}>{item.componentName}</Text>
                <Text style={[styles.load, { color: item.color || "#4F46E5" }]}>
                  {item.componentLoad} • {item.componentStatus}
                </Text>
              </View>
            ))
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Scheduled Jobs</Text>
          {dashboard.jobs.length === 0 ? (
            <Text style={styles.emptyText}>No jobs found.</Text>
          ) : (
            dashboard.jobs.map((item) => (
              <View key={item.id} style={styles.jobRow}>
                <Text style={styles.jobText}>
                  {item.jobName} • {item.scheduleTime} • {item.status}
                </Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F8FAFC" },
  loaderWrap: { flex: 1, justifyContent: "center", alignItems: "center" },
  container: { padding: 18, paddingBottom: 40 },
  title: { fontSize: 24, fontWeight: "800", color: "#111827", marginBottom: 6 },
  subtitle: { fontSize: 14, color: "#6B7280", marginBottom: 18 },
  statsWrap: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  statCard: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  statValue: { fontSize: 21, fontWeight: "800", color: "#111827" },
  statLabel: { fontSize: 13, color: "#6B7280", marginTop: 6 },
  statHint: { fontSize: 12, color: "#4F46E5", marginTop: 6, fontWeight: "700" },
  section: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginTop: 14,
  },
  sectionTitle: { fontSize: 16, fontWeight: "800", color: "#111827", marginBottom: 14 },
  rowItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  name: { color: "#111827", fontSize: 15, fontWeight: "700" },
  load: { fontSize: 14, fontWeight: "800" },
  jobRow: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  jobText: { color: "#111827", fontSize: 14 },
  emptyText: { color: "#6B7280", fontSize: 14 },
});