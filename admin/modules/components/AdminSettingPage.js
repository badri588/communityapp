import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  Alert,
  Switch,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { api } from "../api";

export default function SettingsPage() {
  const [form, setForm] = useState({
    adminName: "",
    adminEmail: "",
    supportPhone: "",
    sessionTimeout: "30",
    enablePush: true,
    enableEmailAlerts: true,
    biometricLogin: false,
    maintenanceMode: false,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadSettings = async () => {
    try {
      const data = await api.getSettings();

      setForm({
        adminName: data?.adminName || "",
        adminEmail: data?.adminEmail || "",
        supportPhone: data?.supportPhone || "",
        sessionTimeout: String(data?.sessionTimeout ?? 30),
        enablePush: !!data?.enablePush,
        enableEmailAlerts: !!data?.enableEmailAlerts,
        biometricLogin: !!data?.biometricLogin,
        maintenanceMode: !!data?.maintenanceMode,
      });
    } catch (error) {
      Alert.alert("Error", "Failed to load settings");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadSettings();

    const timer = setInterval(() => {
      loadSettings();
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const validate = () => {
    let e = {};

    if (!form.adminName.trim()) e.adminName = "Admin name is required";

    if (!form.adminEmail.trim()) {
      e.adminEmail = "Admin email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.adminEmail)) {
      e.adminEmail = "Enter valid email";
    }

    if (!/^[6-9]\d{9}$/.test(form.supportPhone)) {
      e.supportPhone = "Enter valid 10-digit mobile number";
    }

    if (!/^\d+$/.test(form.sessionTimeout)) {
      e.sessionTimeout = "Enter valid numeric value";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSave = async () => {
    if (!validate()) {
      Alert.alert("Validation Error", "Please correct all settings fields.");
      return;
    }

    try {
      await api.updateSettings({
        adminName: form.adminName,
        adminEmail: form.adminEmail,
        supportPhone: form.supportPhone,
        sessionTimeout: Number(form.sessionTimeout),
        enablePush: form.enablePush,
        enableEmailAlerts: form.enableEmailAlerts,
        biometricLogin: form.biometricLogin,
        maintenanceMode: form.maintenanceMode,
      });

      Alert.alert("Success", "Settings saved successfully.");
      loadSettings();
    } catch (error) {
      Alert.alert("Error", "Failed to save settings");
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadSettings();
  };

  if (loading) {
    return (
      <View style={styles.loaderWrap}>
        <ActivityIndicator size="large" color="#6D5DF6" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        >
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>
            Manage admin profile, app controls and security settings.
          </Text>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Admin Profile</Text>

            <Input
              label="Admin Name"
              value={form.adminName}
              onChangeText={(v) => updateField("adminName", v)}
              error={errors.adminName}
            />

            <Input
              label="Admin Email"
              value={form.adminEmail}
              onChangeText={(v) => updateField("adminEmail", v)}
              error={errors.adminEmail}
              keyboardType="email-address"
            />

            <Input
              label="Support Phone"
              value={form.supportPhone}
              onChangeText={(v) => updateField("supportPhone", v.replace(/[^0-9]/g, ""))}
              error={errors.supportPhone}
              keyboardType="phone-pad"
            />

            <Input
              label="Session Timeout (minutes)"
              value={form.sessionTimeout}
              onChangeText={(v) => updateField("sessionTimeout", v.replace(/[^0-9]/g, ""))}
              error={errors.sessionTimeout}
              keyboardType="numeric"
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>App Controls</Text>

            <SwitchRow
              label="Enable Push Notifications"
              value={form.enablePush}
              onValueChange={(v) => updateField("enablePush", v)}
            />

            <SwitchRow
              label="Enable Email Alerts"
              value={form.enableEmailAlerts}
              onValueChange={(v) => updateField("enableEmailAlerts", v)}
            />

            <SwitchRow
              label="Biometric Login"
              value={form.biometricLogin}
              onValueChange={(v) => updateField("biometricLogin", v)}
            />

            <SwitchRow
              label="Maintenance Mode"
              value={form.maintenanceMode}
              onValueChange={(v) => updateField("maintenanceMode", v)}
            />
          </View>

          <Pressable style={styles.button} onPress={onSave}>
            <Text style={styles.buttonText}>Save Settings</Text>
          </Pressable>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

function Input({ label, error, ...props }) {
  return (
    <View style={{ marginBottom: 14 }}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        {...props}
        placeholderTextColor="#6B7280"
        style={[styles.input, error && { borderColor: "#EF4444" }]}
      />
      {!!error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

function SwitchRow({ label, value, onValueChange }) {
  return (
    <View style={styles.switchRow}>
      <Text style={styles.switchLabel}>{label}</Text>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: "#374151", true: "#6D5DF6" }}
        thumbColor="#fff"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#050816" },
  container: { flex: 1 },
  content: { padding: 18, paddingBottom: 40 },
  loaderWrap: {
    flex: 1,
    backgroundColor: "#050816",
    justifyContent: "center",
    alignItems: "center",
  },
  title: { color: "#fff", fontSize: 28, fontWeight: "800" },
  subtitle: { color: "#94A3B8", fontSize: 14, marginTop: 8, lineHeight: 20 },
  section: {
    backgroundColor: "#111B31",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    padding: 16,
    marginTop: 16,
  },
  sectionTitle: { color: "#fff", fontSize: 16, fontWeight: "800", marginBottom: 14 },
  inputLabel: { color: "#94A3B8", fontSize: 13, marginBottom: 8, fontWeight: "600" },
  input: {
    backgroundColor: "#0B1325",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    color: "#fff",
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 15,
  },
  errorText: { color: "#EF4444", fontSize: 12, marginTop: 6, fontWeight: "600" },
  switchRow: {
    backgroundColor: "#0B1325",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    padding: 14,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  switchLabel: { color: "#fff", fontSize: 15, fontWeight: "700", flex: 1, paddingRight: 12 },
  button: {
    backgroundColor: "#6D5DF6",
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 18,
  },
  buttonText: { color: "#fff", fontSize: 15, fontWeight: "800" },
});
