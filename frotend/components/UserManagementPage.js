// import React, { useState } from "react";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { ScrollView,StyleSheet,Text,View,TextInput,Pressable,Alert } from "react-native";
// import { LinearGradient } from "expo-linear-gradient";

// export default function UserManagementPage() {
//     const [form, setForm] = useState({
//         name:"",
//         flat:"",
//         role:"",
//         phone:"",
//     });

//     const [errors,setErrors] = useState({});
  
//     const residents =[
//         {id:1,name:"Rahul Kumar", flat:"Flat 3B", role:"Owner", status:"Active"},
//         {id:2,name:"pallavi",flat:"Flat 5A",role:"Tenant", status:"active"},
//         {id:3,name:"Arjun",flat:"Flat 1C", role:"owner", status:"blocked"},
//         {id:4,name:"sunitha",flat:"Flat 12D",role:"owner",status:"pending"},
//     ];

//     const stats =[
//         {value:"312",label:"Total Residents",hint:"8 this week"},
//         {value:"5", label:"Active Roles",hint:"Admin, manager"},
//         {value:"3", label:"blocked usrs",hint:"needs riview"},
//         {value:"2", label:"Duplicate Merges", hint:"pending"},
//     ];
//       const updateField = (key, value) => {
//         setForm({ ...form, [key]: value });
//         setErrors({ ...errors, [key]: "" });
//     };
    
//     const validate =()=> {
//         let e={};
//         if(!form.name.trim()) e.name = "Resident name is required";
//         if(!form.flat.trim()) e.flat = "Flat number is required";
//         if(!form.role.trim()) e.role ="Role is Required";
//         if(!/^[6-9]\d{9}$/.test(form.phone)) e.phone="Enter valid 10-digit mobile number";
//         setErrors(e);
//         return Object.keys(e).length === 0;
//     };

//     const onAdd =() => {
//         if(!validate()) {
//             Alert.alert("Validation Error", "Please fill all resident details correctly.");
//             return;
//         }
//         Alert.alert("Success","Resident added successfully.");
//         setForm({name:"",flat:"",role:"",phone:""});
//     };

//     return(
//         <SafeAreaView style={styles.safe}>
//             <LinearGradient colors={["#070B18","#091121","#050816"]} style={styles.container}>
//                 <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
//                     <Text style={styles.title}>User Management</Text>
//                     <Text style={styles.subtitle}>
//                         Manage residents, roles and permissions with smooth admin control.
//                     </Text>

//                     <View style={styles.statswrap}>
//                         {stats.map((item,index)=>(
//                             <View key={index} style={styles.statCard}>
//                                 <Text style={styles.statValue}>{item.value}</Text>
//                                 <Text style={styles.statLabel}>{item.label}</Text>
//                                 <Text style={styles.statHint}>{item.hint}</Text>
//                             </View>
//                         ))}
//                     </View>

//                     <View style={styles.section}>
//                         <Text style={styles.sectiontitle}>Resident Directory</Text>
//                         {residents.map((item)=>(
//                             <View key={item.id} style={styles.rowItem}>
//                                 <View>
//                                     <Text style={styles.name}>{item.name}</Text>
//                                     <Text style={styles.meta}>{item.flat}.{item.role}</Text>
//                                 </View>

//                                 <View style={[
//                                     styles.badge,
//                                     item.status === "Active" && styles.active,
//                                     item.status === "blocked" && styles.blocked,
//                                     item.status === "pending" && styles.pending,
//                                 ]}>
//                                     <Text style={styles.badgeText}>{item.status}</Text>
//                                 </View>
//                             </View>
//                         ))}
//                     </View>

//                     <View style={styles.section}>
//                         <Text style={styles.sectionTitle}>Add Resident</Text>
//                         <Input label="Resident Name" value={form.name} onChangeText={(v)=> updateField("name",v)} error={errors.name} />
//                         <Input label="Flat Number" value={form.flat} onChangeText={(v)=> updateField("flat",v)} error={errors.flat} />
//                         <Input label="Role" value={form.role} onChangeText={(v)=>updateField("role",v)} error={errors.role} />
//                         <Input label="Phone" value={form.phone} onChangeText={(v)=> updateField("phone",v.replace(/[^0-9]/g,""))} error={errors.phone} keyboardType="phone-pad" />

//                         <Pressable style={styles.button} onPress={onAdd}>
//                             <Text style={styles.buttonText}>Add Resident</Text>
//                         </Pressable>
//                     </View>
//                 </ScrollView>
//             </LinearGradient>
//         </SafeAreaView>
//     );
// }

// function Input ({label,error, ...props}){
//     return(
//         <View style={{marginBottom:14}}>
//             <Text style={styles.inputLabel}>{label}</Text>
//             <TextInput {...props} placeholderTextColor="#6B7280" style={[styles.input,error && {borderColor:"#EF4444"}]} />
//             {!!error && <Text style={styles.errorText}>{error}</Text>}
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     safe:{flex:1,backgroundColor:"#050816"},
//     container:{flex:1},
//     content:{padding:18,paddingBottom:40},
//     title:{color:"#fff", fontSize:28, fontWeight:"800"},
//     subtitle:{color:"#94A3B8", fontSize:14, marginTop:8, lineHeight:20},
//     statswrap:{
//         flexDirection:"row",
//         flexWrap:"wrap",
//         justifyContent:"space-between",
//         marginTop:18,
//     },
//     statCard:{
//         width:"48%",
//         backgroundColor:"#10192E",
//         borderRadius:18,
//         borderWidth:1,
//         borderColor:"rgba(255,255,255,0.08)",
//         padding:15,
//         marginBottom:12,
//     },
//     statValue:{color:"#fff", fontSize:21, fontWeight:"800"},
//     statLabel:{color:"#94A3B8", fontSize:13, marginTop:6},
//     statHint:{color:"#18D7C5", fontSize:12, marginTop:6, fontWeight:"700"},
//     section:{
//         backgroundColor:"#111B31",
//         borderRadius:20,
//         borderWidth:1,
//         borderColor:"rgba(255,255,255,0.08)",
//         padding:16,
//         marginTop:14,
//     },
//     sectionTitle:{color:"#fff", fontSize:16, fontWeight:"800", marginBottom:14},
//      rowItem:{
//         flexDirection:"row",
//         justifyContent:"space-between",
//         alignItems:"center",
//         paddingVertical:12,
//         borderBottomWidth:1,
//         borderBottomColor:"rgba(255,255,255,0.06",
//      },
//     name:{color:"#fff", fontSize:15, fontWeight:"700"},
//     meta:{color:"#94A3B8", fontSize:13, marginTop:4},
//     badge:{
//         paddingHorizontal:12,
//         paddingVertical:6,
//         borderRadius:999,
//      },
//     active:{backgroundColor:"rgba(34,197,94,0.14)"},
//     blocked:{backgroundColor:"rgba(239,68,68,0.14)"},
//     pending:{backgroundColor:"rgba(245,158,11,0.14)"},
//     badgeText:{color:"#fff", fontSize:12, fontWeight:"700"},
//     inputLabel:{color:"#94A3B8", fontSize:13, marginBottom:8, fontWeight:"600"},
//     input:{
//         backgroundColor:"#0B1325",
//         borderRadius:14,
//         borderWidth:1,
//         borderColor:"rgba(255,255,255,0.08)",
//         color:"#fff",
//         paddingHorizontal:14,
//         paddingVertical:13,
//         fontSize:15,
//     },
//     errorText:{color:"#EF4444", fontSize:12, marginTop:6, fontWeight:"600"},
//     button:{
//         backgroundColor:"#6D5DF6",
//         borderRadius:16,
//         paddingVertical:15,
//         alignItems:"center",
//         marginTop:4,
//     },
//     buttonText:{color:"#fff", fontSize:15, fontWeight:"800"},
// });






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
  ActivityIndicator,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { getUsers, createUser } from "../services/userManagementService";

export default function UserManagementPage() {
  const [form, setForm] = useState({
    name: "",
    flat: "",
    role: "",
    phone: "",
    status: "PENDING",
  });

  const [errors, setErrors] = useState({});
  const [residents, setResidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const loadUsers = async (searchText = "") => {
    try {
      setLoading(true);
      const data = await getUsers(searchText);
      setResidents(data);
    } catch (error) {
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const validate = () => {
    let e = {};
    if (!form.name.trim()) e.name = "Resident name is required";
    if (!form.flat.trim()) e.flat = "Flat number is required";
    if (!form.role.trim()) e.role = "Role is required";
    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      e.phone = "Enter valid 10-digit mobile number";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onAdd = async () => {
    if (!validate()) {
      Alert.alert("Validation Error", "Please fill all resident details correctly.");
      return;
    }

    try {
      setSaving(true);
      await createUser({
        ...form,
        status: "PENDING",
      });

      Alert.alert("Success", "Resident added successfully and sent for admin approval.");
      setForm({
        name: "",
        flat: "",
        role: "",
        phone: "",
        status: "PENDING",
      });
      await loadUsers(search);
    } catch (error) {
      Alert.alert("Error", error.message);
    } finally {
      setSaving(false);
    }
  };

  const stats = [
    {
      value: String(residents.length),
      label: "Total Residents",
      hint: "Live backend data",
    },
    {
      value: String(residents.filter((r) => r.status === "APPROVED").length),
      label: "Approved Users",
      hint: "Admin approved",
    },
    {
      value: String(residents.filter((r) => r.status === "REJECTED").length),
      label: "Rejected Users",
      hint: "Need review",
    },
    {
      value: String(residents.filter((r) => r.status === "PENDING").length),
      label: "Pending Users",
      hint: "Awaiting approval",
    },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient colors={["#070B18", "#091121", "#050816"]} style={styles.container}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>User Management</Text>
          <Text style={styles.subtitle}>
            Manage residents, roles and permissions with smooth admin control.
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
            <Text style={styles.sectionTitle}>Search Residents</Text>
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search by name / flat / role"
              placeholderTextColor="#6B7280"
              style={styles.input}
            />
            <Pressable style={styles.button} onPress={() => loadUsers(search)}>
              <Text style={styles.buttonText}>Search</Text>
            </Pressable>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Resident Directory</Text>

            {loading ? (
              <ActivityIndicator size="large" color="#6D5DF6" />
            ) : residents.length === 0 ? (
              <Text style={styles.emptyText}>No residents found.</Text>
            ) : (
              residents.map((item) => (
                <View key={item.id} style={styles.rowItem}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.meta}>
                      {item.flat} • {item.role} • {item.phone}
                    </Text>
                  </View>

                  <View
                    style={[
                      styles.badge,
                      item.status === "APPROVED" && styles.active,
                      item.status === "REJECTED" && styles.blocked,
                      item.status === "PENDING" && styles.pending,
                    ]}
                  >
                    <Text style={styles.badgeText}>{item.status}</Text>
                  </View>
                </View>
              ))
            )}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Add Resident</Text>

            <Input
              label="Resident Name"
              value={form.name}
              onChangeText={(v) => updateField("name", v)}
              error={errors.name}
            />
            <Input
              label="Flat Number"
              value={form.flat}
              onChangeText={(v) => updateField("flat", v)}
              error={errors.flat}
            />
            <Input
              label="Role"
              value={form.role}
              onChangeText={(v) => updateField("role", v)}
              error={errors.role}
            />
            <Input
              label="Phone"
              value={form.phone}
              onChangeText={(v) => updateField("phone", v.replace(/[^0-9]/g, ""))}
              error={errors.phone}
              keyboardType="phone-pad"
            />

            <Pressable style={styles.button} onPress={onAdd} disabled={saving}>
              <Text style={styles.buttonText}>
                {saving ? "Adding..." : "Add Resident"}
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </LinearGradient>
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

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#050816" },
  container: { flex: 1 },
  content: { padding: 18, paddingBottom: 40 },
  title: { color: "#fff", fontSize: 28, fontWeight: "800" },
  subtitle: { color: "#94A3B8", fontSize: 14, marginTop: 8, lineHeight: 20 },
  statsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 18,
  },
  statCard: {
    width: "48%",
    backgroundColor: "#10192E",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    padding: 15,
    marginBottom: 12,
  },
  statValue: { color: "#fff", fontSize: 21, fontWeight: "800" },
  statLabel: { color: "#94A3B8", fontSize: 13, marginTop: 6 },
  statHint: { color: "#18D7C5", fontSize: 12, marginTop: 6, fontWeight: "700" },
  section: {
    backgroundColor: "#111B31",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    padding: 16,
    marginTop: 14,
  },
  sectionTitle: { color: "#fff", fontSize: 16, fontWeight: "800", marginBottom: 14 },
  rowItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.06)",
  },
  name: { color: "#fff", fontSize: 15, fontWeight: "700" },
  meta: { color: "#94A3B8", fontSize: 13, marginTop: 4 },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  active: { backgroundColor: "rgba(34,197,94,0.14)" },
  blocked: { backgroundColor: "rgba(239,68,68,0.14)" },
  pending: { backgroundColor: "rgba(245,158,11,0.14)" },
  badgeText: { color: "#fff", fontSize: 12, fontWeight: "700" },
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
    marginBottom: 6,
  },
  errorText: { color: "#EF4444", fontSize: 12, marginTop: 6, fontWeight: "600" },
  button: {
    backgroundColor: "#6D5DF6",
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontSize: 15, fontWeight: "800" },
  emptyText: { color: "#94A3B8", fontSize: 14 },
});