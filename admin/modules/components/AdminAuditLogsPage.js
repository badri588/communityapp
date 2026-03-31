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
import { getAuditDashboard } from "../services/auditLogService";

export default function AdminAuditLogsPage() {
  const [dashboard, setDashboard] = useState({
    eventsToday: 0,
    suspiciousCount: 0,
    dataChangesThisWeek: 0,
    logIntegrity: 99.8,
    logs: [],
  });

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadAuditData = async () => {
    try {
      setLoading(true);
      const data = await getAuditDashboard();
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
      const data = await getAuditDashboard();
      setDashboard(data);
    } catch (error) {
      Alert.alert("Error", error.message);
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadAuditData();
  }, []);

  const stats = [
    {
      value: String(dashboard.eventsToday),
      label: "Events Today",
      hint: "Real audit entries",
    },
    {
      value: String(dashboard.suspiciousCount),
      label: "Suspicious Events",
      hint: "Warning / Error",
    },
    {
      value: String(dashboard.dataChangesThisWeek),
      label: "Weekly Changes",
      hint: "Last 7 days",
    },
    {
      value: `${dashboard.logIntegrity}%`,
      label: "Integrity",
      hint: "Verified",
    },
  ];

  const getColorByLevel = (level) => {
    switch ((level || "").toUpperCase()) {
      case "ERROR":
        return "#EF4444";
      case "WARNING":
        return "#F59E0B";
      case "INFO":
        return "#18D7C5";
      default:
        return "#6D5DF6";
    }
  };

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
        <Text style={styles.title}>Admin Audit Logs</Text>
        <Text style={styles.subtitle}>
          Monitor user actions, changes, warnings and system activity.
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
          <Text style={styles.sectionTitle}>Latest Logs</Text>

          {dashboard.logs.length === 0 ? (
            <Text style={styles.emptyText}>No audit logs found.</Text>
          ) : (
            dashboard.logs.map((item) => (
              <View key={item.id} style={styles.logRow}>
                <View
                  style={[
                    styles.dot,
                    { backgroundColor: getColorByLevel(item.level) },
                  ]}
                />
                <View style={{ flex: 1 }}>
                  <Text style={styles.time}>{item.createdAt}</Text>
                  <Text style={styles.logText}>{item.message}</Text>
                  <Text style={styles.level}>{item.level}</Text>
                </View>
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
  logRow: { flexDirection: "row", alignItems: "flex-start", marginBottom: 16 },
  dot: { width: 10, height: 10, borderRadius: 999, marginTop: 6, marginRight: 12 },
  time: { color: "#6B7280", fontSize: 12, fontWeight: "700", marginBottom: 4 },
  logText: { color: "#111827", fontSize: 14, lineHeight: 20 },
  level: { color: "#4F46E5", fontSize: 12, marginTop: 4, fontWeight: "700" },
  emptyText: { color: "#6B7280", fontSize: 14 },
});