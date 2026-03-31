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
} from "react-native";
import { api } from "../api";

export default function AdminBusinessValuePage() {
  const [cards, setCards] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    metricValue: "",
    metricHint: "",
  });

  const [errors, setErrors] = useState({});

  const loadBusinessValue = async () => {
    try {
      const data = await api.getBusinessValue();
      setCards(data || []);
    } catch (error) {
      Alert.alert("Error", "Failed to load business value data");
    }
  };

  useEffect(() => {
    loadBusinessValue();
  }, []);

  const validate = () => {
    let e = {};
    if (!form.title.trim()) e.title = "Title is required";
    if (!form.description.trim()) e.description = "Description is required";
    if (!form.metricValue.trim()) e.metricValue = "Metric value is required";
    if (!form.metricHint.trim()) e.metricHint = "Metric hint is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({
      title: "",
      description: "",
      metricValue: "",
      metricHint: "",
    });
    setErrors({});
  };

  const onSubmit = async () => {
    if (!validate()) {
      Alert.alert("Validation Error", "Please fill all fields correctly");
      return;
    }

    try {
      if (editingId) {
        await api.updateBusinessValue(editingId, form);
        Alert.alert("Success", "Business value updated successfully");
      } else {
        await api.createBusinessValue(form);
        Alert.alert("Success", "Business value created successfully");
      }

      resetForm();
      loadBusinessValue();
    } catch (error) {
      Alert.alert("Error", "Failed to save business value");
    }
  };

  const onEdit = (item) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      description: item.description,
      metricValue: item.metricValue,
      metricHint: item.metricHint,
    });
  };

  const onDelete = async (id) => {
    try {
      await api.deleteBusinessValue(id);
      Alert.alert("Deleted", "Business value deleted successfully");
      loadBusinessValue();
    } catch (error) {
      Alert.alert("Error", "Failed to delete business value");
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Admin Business Value</Text>
          <Text style={styles.subTitle}>
            Add, edit and delete business value cards. All changes reflect in user app.
          </Text>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              {editingId ? "Edit Business Value" : "Add Business Value"}
            </Text>

            <Input
              label="Title"
              value={form.title}
              onChangeText={(v) => setForm({ ...form, title: v })}
              error={errors.title}
            />

            <Input
              label="Description"
              value={form.description}
              onChangeText={(v) => setForm({ ...form, description: v })}
              error={errors.description}
              multiline
            />

            <Input
              label="Metric Value"
              value={form.metricValue}
              onChangeText={(v) => setForm({ ...form, metricValue: v })}
              error={errors.metricValue}
            />

            <Input
              label="Metric Hint"
              value={form.metricHint}
              onChangeText={(v) => setForm({ ...form, metricHint: v })}
              error={errors.metricHint}
            />

            <Pressable style={styles.button} onPress={onSubmit}>
              <Text style={styles.buttonText}>
                {editingId ? "Update Card" : "Add Card"}
              </Text>
            </Pressable>

            {editingId ? (
              <Pressable style={styles.cancelBtn} onPress={resetForm}>
                <Text style={styles.buttonText}>Cancel</Text>
              </Pressable>
            ) : null}
          </View>

          {cards.map((item) => (
            <View key={item.id} style={styles.card}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDesc}>{item.description}</Text>
              <Text style={styles.metric}>
                {item.metricValue} • {item.metricHint}
              </Text>

              <View style={styles.actionRow}>
                <Pressable style={styles.editBtn} onPress={() => onEdit(item)}>
                  <Text style={styles.buttonText}>Edit</Text>
                </Pressable>

                <Pressable style={styles.deleteBtn} onPress={() => onDelete(item.id)}>
                  <Text style={styles.buttonText}>Delete</Text>
                </Pressable>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

function Input({ label, error, multiline = false, ...props }) {
  return (
    <View style={{ marginBottom: 14 }}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        {...props}
        multiline={multiline}
        placeholderTextColor="#6B7280"
        style={[
          styles.input,
          multiline && { minHeight: 100, textAlignVertical: "top" },
          error && { borderColor: "#EF4444" },
        ]}
      />
      {!!error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#050816" },
  container: { flex: 1 },
  content: { padding: 18, paddingBottom: 40 },
  title: { color: "#fff", fontSize: 28, fontWeight: "800" },
  subTitle: { color: "#94A3B8", fontSize: 14, marginTop: 8, lineHeight: 20 },
  section: {
    backgroundColor: "#111B31",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    padding: 16,
    marginTop: 14,
    marginBottom: 18,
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
  errorText: { color: "#EF4444", fontSize: 12, marginTop: 6 },
  button: {
    backgroundColor: "#6D5DF6",
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 8,
  },
  cancelBtn: {
    backgroundColor: "#475569",
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontSize: 15, fontWeight: "800" },
  card: {
    backgroundColor: "#111B31",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    padding: 16,
    marginTop: 14,
  },
  cardTitle: { color: "#fff", fontSize: 16, fontWeight: "800" },
  cardDesc: { color: "#94A3B8", fontSize: 14, lineHeight: 21, marginTop: 10 },
  metric: { color: "#18D7C5", fontSize: 13, marginTop: 10, fontWeight: "700" },
  actionRow: { flexDirection: "row", marginTop: 14, gap: 10 },
  editBtn: {
    flex: 1,
    backgroundColor: "#0EA5E9",
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: "center",
  },
  deleteBtn: {
    flex: 1,
    backgroundColor: "#EF4444",
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: "center",
  },
});
