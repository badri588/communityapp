import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
  Alert,
  ActivityIndicator,
  Switch,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getSocietyConfig, saveSocietyConfig } from "../services/societyService";

export default function AdminSocietyConfigPage() {
  const [form, setForm] = useState({
    societyName: "",
    registrationNo: "",
    cityState: "",
    contactEmail: "",
    phone: "",
    operatingHours: "",
    gstNumber: "",
    taxRate: "",
    darkMode: false,
    totalUnits: 0,
    holidayCount: 0,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const loadSocietyConfig = async () => {
    try {
      setLoading(true);
      const data = await getSocietyConfig();

      if (data && data.id) {
        setForm({
          societyName: data.societyName || "",
          registrationNo: data.registrationNo || "",
          cityState: data.cityState || "",
          contactEmail: data.contactEmail || "",
          phone: data.phone || "",
          operatingHours: data.operatingHours || "",
          gstNumber: data.gstNumber || "",
          taxRate: data.taxRate || "",
          darkMode: data.darkMode ?? false,
          totalUnits: data.totalUnits ?? 0,
          holidayCount: data.holidayCount ?? 0,
        });
      }
    } catch (error) {
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSocietyConfig();
  }, []);

  const handleSave = async () => {
    try {
      setSaving(true);

      await saveSocietyConfig({
        ...form,
        gstNumber: form.gstNumber.toUpperCase(),
        totalUnits: Number(form.totalUnits),
        holidayCount: Number(form.holidayCount),
      });

      Alert.alert("Success", "Society configuration saved successfully");
      await loadSocietyConfig();
    } catch (error) {
      Alert.alert("Error", error.message);
    } finally {
      setSaving(false);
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
        <Text style={styles.title}>Admin Society Configuration</Text>
        <Text style={styles.subtitle}>
          Manage the society settings and save them to backend.
        </Text>

        <Input
          label="Society Name"
          value={form.societyName}
          onChangeText={(v) => updateField("societyName", v)}
        />

        <Input
          label="Registration No"
          value={form.registrationNo}
          onChangeText={(v) => updateField("registrationNo", v)}
        />

        <Input
          label="City / State"
          value={form.cityState}
          onChangeText={(v) => updateField("cityState", v)}
        />

        <Input
          label="Contact Email"
          value={form.contactEmail}
          onChangeText={(v) => updateField("contactEmail", v)}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Input
          label="Phone"
          value={form.phone}
          onChangeText={(v) => updateField("phone", v)}
          keyboardType="phone-pad"
        />

        <Input
          label="Operating Hours"
          value={form.operatingHours}
          onChangeText={(v) => updateField("operatingHours", v)}
        />

        <Input
          label="GST Number"
          value={form.gstNumber}
          onChangeText={(v) => updateField("gstNumber", v.toUpperCase())}
          autoCapitalize="characters"
        />

        <Input
          label="Tax Rate"
          value={form.taxRate}
          onChangeText={(v) => updateField("taxRate", v)}
        />

        <Input
          label="Total Units"
          value={String(form.totalUnits)}
          onChangeText={(v) => updateField("totalUnits", v.replace(/[^0-9]/g, ""))}
          keyboardType="numeric"
        />

        <Input
          label="Holiday Count"
          value={String(form.holidayCount)}
          onChangeText={(v) => updateField("holidayCount", v.replace(/[^0-9]/g, ""))}
          keyboardType="numeric"
        />

        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Dark Mode</Text>
          <Switch
            value={form.darkMode}
            onValueChange={(v) => updateField("darkMode", v)}
          />
        </View>

        <Pressable style={styles.button} onPress={handleSave} disabled={saving}>
          <Text style={styles.buttonText}>
            {saving ? "Saving..." : "Save Configuration"}
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

function Input({ label, ...props }) {
  return (
    <View style={styles.inputWrap}>
      <Text style={styles.label}>{label}</Text>
      <TextInput {...props} style={styles.input} placeholderTextColor="#888" />
    </View>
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
  inputWrap: {
    marginBottom: 14,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 15,
    color: "#111827",
  },
  switchRow: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    padding: 14,
    marginTop: 6,
    marginBottom: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  switchLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
  },
  button: {
    backgroundColor: "#4F46E5",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
});