// import React, { useState } from "react";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { ScrollView,StyleSheet,Text,View,TextInput,Pressable,Alert } from "react-native";
// import { LinearGradient } from "expo-linear-gradient";

// export default function StaffManagemetPage() {
//     const [form, setForm] = useState({
//         name:"",
//         departmet:"",
//         shift:"",
//         phone:"",
//     });

//     const [errors, setErros] =useState({});

//     const staff =[
//         {id:1, name:"Vikram", dept:"Security", shift:"Morning", status:"on duty"},
//         {id:2, name:"lakshmi", dept:"housekeeping",shift:"morning", status:"on duty"},
//         {id:3, name:"ravi", dept:"maintenance",shift:"All shifts", status:"on Leave"},
//         {id:4, name:"kiran", dept:"Gardener", shift:"MOrning", status:"on duty"},
//     ];
//     const stats =[
//         {value:"24", label:"Total Staff", hint:"2 new this month"},
//         {value:"91%",label:"Attendance", hint:"Above target"},
//         {value:"₹4.2L", label:"payroll", hint:"Processed"},
//         {value:"4.6/5", label:"performance", hint:"excellent"},
//     ];

//     const updateField = (key, value) => {
//         setForm({...form, [key]: value});
//         setErros({...errors,[key]:""});
//     };

//     const validate =()=>{
//         let e = {};
//         if(!form.name.trim()) e.name = "staff name is required";
//         if(!form.departmet.trim()) e.departmet ="Department is required";
//         if(!form.shift.trim()) e.shift = "shift is required";
//         if(!/^[6-9]\d{9}$/.test(form.phone)) e.phone ="Enter valid 10-digit mobile number";
//         setErros(e);
//         return Object.keys(e).length === 0;
//     };

//     const onAdd = () => {
//         if(!validate()) {
//             Alert.alert("validation Error", "please fill all staff details correctly");
//             return;
//         }
//         Alert.alert("success", "staff member added successfully.");
//         setForm({name:"",departmet:"",shift:"",phone:""});
//     };

//     return(
//         <SafeAreaView style={styles.safe}>
//             <LinearGradient colors={["#070B18","#091121", "#050816"]} style={styles.container}>
//                 <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
//                     <Text style={styles.title}>Staff Management</Text>
//                     <Text style={styles.subTitle}>Track attendance ,payrole, departments and shifts smoothly.</Text>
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
//                         <Text style={styles.sectionTitle}>Staff Overview</Text>
//                         {staff.map((item)=>(
//                             <View key={item.id} style={styles.rowItem}>
//                                 <View>
//                                     <Text style={styles.name}>{item.name}</Text>
//                                     <Text style={styles.meta}>{item.dept}.{item.shift}</Text>
//                                 </View>
//                                 <View style={[styles.badge,item.status === "on Duty" ? styles.active : styles.pending]}>
//                                     <Text style={styles.badgeText}>{item.status}</Text>
//                                 </View>
//                             </View>
//                         ))}
//                     </View>

//                     <View style={styles.section}>
//                         <Text style={styles.sectionTitle}>Add Staff Member</Text>
//                         <Input label="staff Name" value={form.name} onChangeText={(v)=> updateField("name",v)} error={errors.name} />
//                         <Input label="Department" value={form.departmet} onChangeText={(v)=> updateField("department",v)} error={errors.departmet}/>
//                         <Input label="Shift" value={form.shift} onChangeText={(v)=> updateField("shift",v)} error={errors.shift}/>
//                         <Input label="phone" value={form.phone} onChangeText={(v)=> updateField("phone",v.replace(/[^0-9]/g,""))} error={errors.phone} keyboardType="phone-pad"/>

//                         <Pressable style={styles.button} onPress={onAdd}>
//                             <Text style={styles.buttontext}>Add Staff</Text>
//                         </Pressable>
//                     </View>
//                 </ScrollView>
//             </LinearGradient>
//         </SafeAreaView>
//     );
// }

// function Input ({label,error, ...props}) {
//     return(
//         <View style={{marginBottom:14}}>
//             <Text style={styles.inputLabel}>{label}</Text>
//             <TextInput {...props} placeholderTextColor="#6B7280" style={[styles.input,error && {borderColor:"#EF4444"}]}/>
//             {!! error && <Text style={styles.errorText}>{error}</Text>}
//         </View>
//     );
// }

// const styles =StyleSheet.create({
//     safe:{flex:1, backgroundColor:"#050816"},
//     container:{flex:1},
//     content:{padding:18, paddingBottom:40},
//     title:{color:"#fff",fontSize:28,fontWeight:"800"},
//     subTitle:{color:"#94A3B8",fontSize:14,marginTop:8,lineHeight:20},
//     statswrap:{flexDirection:"row", flexWrap:"wrap", justifyContent:"space-between",marginTop:18},
//     starCard:{
//         width:"48%",
//         backgroundColor:"#10192E",
//         borderRadius:18,
//         borderWidth:1,
//         borderColor:"rgba(255,255,255.0.08)",
//         padding:15,
//         marginBottom:12,
//     },
//     statValue:{color:"#fff", fontSize:21,fontWeight:"800"},
//     statLabel:{color:"#94A3B8", fontSize:13, marginTop:6},
//     statHint:{color:"#18D7C5", fontSize:12, marginTop:6, fontWeight:"700"},
//     section:{
//         backgroundColor:"#111B31",
//         borderRadius:20,
//         borderWidth:1,
//         borderColor:"rgba(255,255,255,0.08)",
//         padding:"16",
//         marginTop:14,
//     },
//     sectionTitle:{color:"#fff", fontSize:16, fontWeight:"800", marginBottom:14},
//     rowItem:{
//         flexDirection:"row",
//         justifyContent:"space-between",
//         alignItems:"center",
//         paddingVertical:12,
//         borderBottomWidth:1,
//         borderBottomColor:"rgba(255,255,255,0.06)",
//     },

//     name:{color:"#fff", fontSize:15, fontWeight:"700"},
//     meta:{color:"#94A3B8",fontSize:13, marginTop:4},
//     badge:{paddingHorizontal:12, paddingVertical:6, borderRadius:999},
//     active:{backgroundColor:"rgba(34,197,94,0.14)"},
//     padding:{backgroundColor:"rgba(245,158,11,0.14)"},
//     badgeText:{color:"#FFF", fontSize:12, fontWeight:"700"},
//     inputLabel:{color:"#94A3B8", fontSize:13, marginBottom:8,fontWeight:"600"},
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
//     errorText:{color:"#EF4444",fontSize:12, marginTop:6,fontWeight:"600"},
//     button:{
//         backgroundColor:"#6D5DF6",
//         borderRadius:16,
//         paddingVertical:15,
//         alignItems:"center",
//         marginTop:8,
//     },
//     buttontext:{color:"#fff", fontSize:15,fontWeight:"800"},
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
import { createStaff, getStaff } from "../services/staffService";

export default function StaffManagementPage() {
  const [form, setForm] = useState({
    name: "",
    department: "",
    shift: "",
    phone: "",
  });

  const [errors, setErrors] = useState({});
  const [staffList, setStaffList] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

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

  const validate = () => {
    let e = {};
    if (!form.name.trim()) e.name = "Staff name is required";
    if (!form.department.trim()) e.department = "Department is required";
    if (!form.shift.trim()) e.shift = "Shift is required";
    if (!/^[6-9]\d{9}$/.test(form.phone)) e.phone = "Enter valid 10-digit mobile number";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onAdd = async () => {
    if (!validate()) {
      Alert.alert("Validation Error", "Please fill all staff details correctly.");
      return;
    }

    try {
      setSaving(true);
      await createStaff({
        ...form,
        status: "PENDING",
      });

      Alert.alert("Success", "Staff member added and sent for admin approval.");
      setForm({
        name: "",
        department: "",
        shift: "",
        phone: "",
      });
      await loadStaff(search);
    } catch (error) {
      Alert.alert("Error", error.message);
    } finally {
      setSaving(false);
    }
  };

  const stats = [
    {
      value: String(staffList.length),
      label: "Total Staff",
      hint: "Live backend",
    },
    {
      value: String(staffList.filter((x) => x.status === "APPROVED").length),
      label: "Approved",
      hint: "Admin approved",
    },
    {
      value: String(staffList.filter((x) => x.status === "REJECTED").length),
      label: "Rejected",
      hint: "Need correction",
    },
    {
      value: String(staffList.filter((x) => x.status === "PENDING").length),
      label: "Pending",
      hint: "Awaiting admin",
    },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient colors={["#070B18", "#091121", "#050816"]} style={styles.container}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Staff Management</Text>
          <Text style={styles.subTitle}>
            Track attendance, departments, shifts and approval workflow.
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
            <Text style={styles.sectionTitle}>Search Staff</Text>
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search by name / department / shift"
              placeholderTextColor="#6B7280"
              style={styles.input}
            />
            <Pressable style={styles.button} onPress={() => loadStaff(search)}>
              <Text style={styles.buttonText}>Search</Text>
            </Pressable>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Staff Overview</Text>

            {loading ? (
              <ActivityIndicator size="large" color="#6D5DF6" />
            ) : staffList.length === 0 ? (
              <Text style={styles.emptyText}>No staff found.</Text>
            ) : (
              staffList.map((item) => (
                <View key={item.id} style={styles.rowItem}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.meta}>
                      {item.department} • {item.shift} • {item.phone}
                    </Text>
                  </View>

                  <View
                    style={[
                      styles.badge,
                      item.status === "APPROVED" && styles.active,
                      item.status === "REJECTED" && styles.rejected,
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
            <Text style={styles.sectionTitle}>Add Staff Member</Text>

            <Input
              label="Staff Name"
              value={form.name}
              onChangeText={(v) => updateField("name", v)}
              error={errors.name}
            />
            <Input
              label="Department"
              value={form.department}
              onChangeText={(v) => updateField("department", v)}
              error={errors.department}
            />
            <Input
              label="Shift"
              value={form.shift}
              onChangeText={(v) => updateField("shift", v)}
              error={errors.shift}
            />
            <Input
              label="Phone"
              value={form.phone}
              onChangeText={(v) => updateField("phone", v.replace(/[^0-9]/g, ""))}
              error={errors.phone}
              keyboardType="phone-pad"
            />

            <Pressable style={styles.button} onPress={onAdd} disabled={saving}>
              <Text style={styles.buttonText}>{saving ? "Adding..." : "Add Staff"}</Text>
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
  subTitle: { color: "#94A3B8", fontSize: 14, marginTop: 8, lineHeight: 20 },
  statsWrap: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", marginTop: 18 },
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
  badge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999 },
  active: { backgroundColor: "rgba(34,197,94,0.14)" },
  rejected: { backgroundColor: "rgba(239,68,68,0.14)" },
  pending: { backgroundColor: "rgba(245,158,11,0.14)" },
  badgeText: { color: "#FFF", fontSize: 12, fontWeight: "700" },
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