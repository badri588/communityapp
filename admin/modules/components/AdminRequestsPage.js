import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  getAdminRequests,
  updateRequestStatus,
} from "../services/societyService";

export default function AdminRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoadingId, setActionLoadingId] = useState(null);

  // HERE you place await getAdminRequests()
  const loadRequests = async () => {
    try {
      setLoading(true);
      const data = await getAdminRequests();
      setRequests(data);
    } catch (error) {
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  // HERE call loadRequests() when page opens
  useEffect(() => {
    loadRequests();
  }, []);

  const handleApprove = async (id) => {
    try {
      setActionLoadingId(id);

      await updateRequestStatus(id, {
        status: "APPROVED",
        adminRemarks: "Approved by admin",
      });

      Alert.alert("Success", "Request approved successfully");
      await loadRequests(); // refresh list
    } catch (error) {
      Alert.alert("Error", error.message);
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleReject = async (id) => {
    try {
      setActionLoadingId(id);

      await updateRequestStatus(id, {
        status: "REJECTED",
        adminRemarks: "Rejected by admin",
      });

      Alert.alert("Success", "Request rejected successfully");
      await loadRequests(); // refresh list
    } catch (error) {
      Alert.alert("Error", error.message);
    } finally {
      setActionLoadingId(null);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#4F46E5" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Admin Requests</Text>
        <Text style={styles.subtitle}>
          Review user requests and approve or reject them.
        </Text>

        {requests.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>No requests found</Text>
          </View>
        ) : (
          requests.map((item) => (
            <View key={item.id} style={styles.card}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardText}>Request Type: {item.requestType}</Text>
              <Text style={styles.cardText}>Requested By: {item.requestedBy}</Text>
              <Text style={styles.cardText}>Description: {item.description}</Text>
              <Text style={styles.status}>Status: {item.status}</Text>
              <Text style={styles.remarks}>
                Admin Remarks: {item.adminRemarks || "-"}
              </Text>

              {item.status === "PENDING" && (
                <View style={styles.actionRow}>
                  <Pressable
                    style={[styles.button, styles.approveBtn]}
                    onPress={() => handleApprove(item.id)}
                    disabled={actionLoadingId === item.id}
                  >
                    <Text style={styles.buttonText}>
                      {actionLoadingId === item.id ? "Please wait..." : "Approve"}
                    </Text>
                  </Pressable>

                  <Pressable
                    style={[styles.button, styles.rejectBtn]}
                    onPress={() => handleReject(item.id)}
                    disabled={actionLoadingId === item.id}
                  >
                    <Text style={styles.buttonText}>
                      {actionLoadingId === item.id ? "Please wait..." : "Reject"}
                    </Text>
                  </Pressable>
                </View>
              )}
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    padding: 18,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 20,
  },
  emptyBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  emptyText: {
    color: "#6B7280",
    fontSize: 15,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },
  cardText: {
    fontSize: 14,
    color: "#374151",
    marginBottom: 5,
  },
  status: {
    fontSize: 14,
    fontWeight: "700",
    color: "#4F46E5",
    marginTop: 8,
  },
  remarks: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 6,
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 14,
  },
  button: {
    flex: 0.48,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  approveBtn: {
    backgroundColor: "#16A34A",
  },
  rejectBtn: {
    backgroundColor: "#DC2626",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
});