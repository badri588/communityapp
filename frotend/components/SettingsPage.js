// import React,{useState} from "react";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { ScrollView,StyleSheet,Text,View,TextInput,Pressable,Alert,Switch, } from "react-native";
// import { LinearGradient } from "expo-linear-gradient";

// export default function SettingsPage(){
//     const [form,setForm] =useState({
//         adminName:"Society Super Admin",
//         adminEmail:"Superadmin@gvh.com",
//         supportPhone:"9876543210",
//         sessionTimeout:"30",
//         enablePush:true,
//         enableEmailAlerts:true,
//         biometricLogin:false,
//         maintenanceMode:false,
//     });

//     const [errors,setErrors] =useState({});

//     const updateField = (key,value) => {
//         setForm({...form,[key]:value});
//         setErrors({...errors,[key]:""});
//     };

//     const validate =() => {
//         let e={};

//         if (!form.adminName.trim()) e.adminName = "Admin name is required";

//         if(!form.adminEmail.trim()){
//             e.adminEmail = "Admin email is required";
//         } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.adminEmail)) {
//             e.adminEmail="Enter valid email";
//         }

//         if(!/^[6-9]\d{9}$/.test(form.supportPhone)) {
//             e.supportPhone="Enter valid 10-digit mobile number";
//         }

//         if(!/^\d+$/.test(form.sessionTimeout)){
//             e.sessionTimeout="Enter valid numeric value";
//         }

//         setErrors(e);
//         return Object.keys(e).length === 0;
//     };

//     const onSave=()=>{
//         if(!validate()) {
//             Alert.alert("Validation Error", "please correct all setting fields.");
//             return;
//         }
//         Alert.alert("Success","settings Saved successfully.");
//     };

//     return(
//         <SafeAreaView style={styles.safe}>
//             <LinearGradient colors={["#070B18","#091121","#050816"]} style={styles.container}>
//                 <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
//                     <Text style={styles.title}>Settings</Text>
//                     <Text style={styles.subtitle}>manage admin profile, app controls and security settings.</Text>

//                     <View style={styles.section}>
//                         <Text style={styles.sectionTitle}>Admin profile</Text>
//                         <Input label="Admin Name" value={form.adminName} onChangeText={(v)=> updateField("adminName",v)} error={errors.adminName}/>
//                         <Input label="Admin Email" value={form.adminEmail} onChangeText={(v)=> updateField("adminEmail",v)} error={errors.adminEmail} keyboardType="email-address"/>
//                         <Input label="Support Phone" value={form.supportPhone} onChangeText={(v)=>updateField("supportPhone", v.replace(/[^0-9]/g,""))} error={errors.supportPhone} keyboardType="phone-pad" />
//                         <Input label="sessionTimeout (minitus)" value={form.sessionTimeout} onChangeText={(v)=> updateField("sessionTimeout",v.replace(/[^0-9]/g,""))} error={errors.sessionTimeout} keyboardType="numeric"/>
//                     </View>

//                     <View style={styles.section}>
//                         <Text style={styles.sectionTitle}>App Controls</Text>

//                         <SwitchRow label="Enable push Notifications" value={form.enablePush} onValueChange={(v)=> updateField("enablePush", v)}/>
//                         <SwitchRow label="Enable Email Alerts" value={form.enableEmailAlerts} onValueChange={(v)=> updateField("enabledEmailAlerts",v)}/>
//                         <SwitchRow label="Biometric Login" value={form.biometricLogin} onValueChange={(v)=>updateField("biometricLogin",v)}/>
//                         <SwitchRow label="Maintenance Mode" value={form.maintenanceMode} onValueChange={()=>updateField("maintenanceMode",v)}/>
//                     </View>

//                     <Pressable style={styles.button} onPress={onSave}>
//                         <Text style={styles.butttonText}>Save Settings</Text>
//                     </Pressable>
//                 </ScrollView>
//             </LinearGradient>
//         </SafeAreaView>
//     );
// }

// function Input({label,error,...props}){
//     return(
//         <View style={{marginBottom:14}}>
//             <Text style={styles.inputLabel}>{label}</Text>
//             <TextInput {...props} placeholderTextColor="#6B7280" style={[styles.input,error && {borderColor:"#EF4444"}]} />
//             {!!error && <Text style={styles.errorText}>{error}</Text>}
//         </View>
//     );
// }

// function SwitchRow ({label, value, onValueChange}){
//     return(
//         <View style={styles.switchRow}>
//             <Text style={styles.switchLabel}>{label}</Text>
//             <Switch value={value} onValueChange={onValueChange} trackColor={{false:"#374151",true:"#6D5DF6"}} thumbColor="#fff" />
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     safe:{flex:1, backgroundColor:"#050816"},
//     container:{flex:1},
//     content:{padding:18, paddingBottom:40},
//     title:{color:"#fff", fontSize:28, fontWeight:"800"},
//     subtitle:{color:"#94A3B8", fontSize:14, marginTop:8,lineHeight:20},
//     section:{
//         backgroundColor:"#111B31",
//         borderRadius:20,
//         borderWidth:1,
//         borderColor:"rgba(255,255,255,0.08)",
//         padding:16,
//         marginTop:16,
//     },
//     sectionTitle:{color:"#fff", fontSize:16, fontWeight:"800",marginBottom:14},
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
//     errorText:{color:"#EF4444", fontSize:12,marginTop:6,fontWeight:"600"},
//     switchRow:{
//         backgroundColor:"#0B1325",
//         borderRadius:14,
//         borderWidth:1,
//         borderColor:"rgba(255,255,255,0.08)",
//         padding:14,
//         marginBottom:12,
//         flexDirection:"row",
//         justifyContent:"space-between",
//         alignItems:"center",
//     },
//     switchLabel:{color:"#fff", fontSize:15, fontWeight:"700",flex:1,paddingRight:12},
//     button:{
//         backgroundColor:"#6D5DF6",
//         borderRadius:16,
//         paddingVertical:15,
//         alignItems:"center",
//         marginTop:18,
//     },
//     butttonText:{color:"#fff", fontSize:15,fontWeight:"800"},
// });




// import React, { useEffect, useState } from "react";
// import { SafeAreaView } from "react-native-safe-area-context";
// import {
//   ScrollView,
//   StyleSheet,
//   Text,
//   View,
//   ActivityIndicator,
//   RefreshControl,
// } from "react-native";
// import { LinearGradient } from "expo-linear-gradient";
// import { api } from "../api";

// export default function SettingsPage() {
//   const [settings, setSettings] = useState({
//     adminName: "",
//     adminEmail: "",
//     supportPhone: "",
//     sessionTimeout: "30",
//     enablePush: false,
//     enableEmailAlerts: false,
//     biometricLogin: false,
//     maintenanceMode: false,
//   });

//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);

//   const loadSettings = async () => {
//     try {
//       const data = await api.getSettings();

//       setSettings({
//         adminName: data?.adminName || "",
//         adminEmail: data?.adminEmail || "",
//         supportPhone: data?.supportPhone || "",
//         sessionTimeout: String(data?.sessionTimeout ?? 30),
//         enablePush: !!data?.enablePush,
//         enableEmailAlerts: !!data?.enableEmailAlerts,
//         biometricLogin: !!data?.biometricLogin,
//         maintenanceMode: !!data?.maintenanceMode,
//       });
//     } catch (error) {
//       console.log("Failed to load settings:", error.message);
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   useEffect(() => {
//     loadSettings();

//     const timer = setInterval(() => {
//       loadSettings();
//     }, 5000);

//     return () => clearInterval(timer);
//   }, []);

//   const onRefresh = () => {
//     setRefreshing(true);
//     loadSettings();
//   };

//   if (loading) {
//     return (
//       <View style={styles.loaderWrap}>
//         <ActivityIndicator size="large" color="#6D5DF6" />
//       </View>
//     );
//   }

//   return (
//     <SafeAreaView style={styles.safe}>
//       <LinearGradient colors={["#070B18", "#091121", "#050816"]} style={styles.container}>
//         <ScrollView
//           contentContainerStyle={styles.content}
//           showsVerticalScrollIndicator={false}
//           refreshControl={
//             <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
//           }
//         >
//           <Text style={styles.title}>App Settings</Text>
//           <Text style={styles.subtitle}>
//             These settings are managed by admin and shown here live for users.
//           </Text>

//           <View style={styles.section}>
//             <Text style={styles.sectionTitle}>Support Information</Text>

//             <InfoRow label="Support Admin" value={settings.adminName || "Not Available"} />
//             <InfoRow label="Support Email" value={settings.adminEmail || "Not Available"} />
//             <InfoRow label="Support Phone" value={settings.supportPhone || "Not Available"} />
//             <InfoRow label="Session Timeout" value={`${settings.sessionTimeout} minutes`} />
//           </View>

//           <View style={styles.section}>
//             <Text style={styles.sectionTitle}>Enabled Features</Text>

//             <StatusRow
//               label="Push Notifications"
//               value={settings.enablePush}
//             />
//             <StatusRow
//               label="Email Alerts"
//               value={settings.enableEmailAlerts}
//             />
//             <StatusRow
//               label="Biometric Login"
//               value={settings.biometricLogin}
//             />
//             <StatusRow
//               label="Maintenance Mode"
//               value={settings.maintenanceMode}
//               danger
//             />
//           </View>
//         </ScrollView>
//       </LinearGradient>
//     </SafeAreaView>
//   );
// }

// function InfoRow({ label, value }) {
//   return (
//     <View style={styles.infoRow}>
//       <Text style={styles.infoLabel}>{label}</Text>
//       <Text style={styles.infoValue}>{value}</Text>
//     </View>
//   );
// }

// function StatusRow({ label, value, danger = false }) {
//   return (
//     <View style={styles.infoRow}>
//       <Text style={styles.infoLabel}>{label}</Text>
//       <Text
//         style={[
//           styles.statusValue,
//           value ? styles.enabledText : styles.disabledText,
//           danger && value ? styles.dangerText : null,
//         ]}
//       >
//         {value ? "Enabled" : "Disabled"}
//       </Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   safe: {
//     flex: 1,
//     backgroundColor: "#050816",
//   },
//   container: {
//     flex: 1,
//   },
//   content: {
//     padding: 18,
//     paddingBottom: 40,
//   },
//   loaderWrap: {
//     flex: 1,
//     backgroundColor: "#050816",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   title: {
//     color: "#fff",
//     fontSize: 28,
//     fontWeight: "800",
//   },
//   subtitle: {
//     color: "#94A3B8",
//     fontSize: 14,
//     marginTop: 8,
//     lineHeight: 20,
//   },
//   section: {
//     backgroundColor: "#111B31",
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: "rgba(255,255,255,0.08)",
//     padding: 16,
//     marginTop: 16,
//   },
//   sectionTitle: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "800",
//     marginBottom: 14,
//   },
//   infoRow: {
//     backgroundColor: "#0B1325",
//     borderRadius: 14,
//     borderWidth: 1,
//     borderColor: "rgba(255,255,255,0.08)",
//     padding: 14,
//     marginBottom: 12,
//   },
//   infoLabel: {
//     color: "#94A3B8",
//     fontSize: 13,
//     marginBottom: 6,
//     fontWeight: "600",
//   },
//   infoValue: {
//     color: "#fff",
//     fontSize: 15,
//     fontWeight: "700",
//   },
//   statusValue: {
//     fontSize: 15,
//     fontWeight: "800",
//   },
//   enabledText: {
//     color: "#22C55E",
//   },
//   disabledText: {
//     color: "#CBD5E1",
//   },
//   dangerText: {
//     color: "#EF4444",
//   },
// });




import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
  RefreshControl,
  TextInput,
  Switch,
  TouchableOpacity,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { api } from "../api";

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    adminName: "",
    adminEmail: "",
    supportPhone: "",
    sessionTimeout: "30",
    enablePush: false,
    enableEmailAlerts: false,
    biometricLogin: false,
    maintenanceMode: false,
  });

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);

  const loadSettings = async () => {
    try {
      const data = await api.getSettings();

      setSettings({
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
      console.log("Failed to load settings:", error.message);
      Alert.alert("Error", "Failed to load settings");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadSettings();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadSettings();
  };

  const updateField = (key, value) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const saveSettings = async () => {
    try {
      setSaving(true);

      const payload = {
        ...settings,
        sessionTimeout: Number(settings.sessionTimeout),
      };

      await api.updateSettings(payload);
      Alert.alert("Success", "Settings updated successfully");
      loadSettings();
    } catch (error) {
      console.log("Failed to save settings:", error.message);
      Alert.alert("Error", "Failed to save settings");
    } finally {
      setSaving(false);
    }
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
      <LinearGradient colors={["#070B18", "#091121", "#050816"]} style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          <Text style={styles.title}>App Settings</Text>
          <Text style={styles.subtitle}>
            Update admin settings and app features here.
          </Text>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Support Information</Text>

            <FormInput
              label="Admin Name"
              value={settings.adminName}
              onChangeText={(text) => updateField("adminName", text)}
            />

            <FormInput
              label="Admin Email"
              value={settings.adminEmail}
              onChangeText={(text) => updateField("adminEmail", text)}
              keyboardType="email-address"
            />

            <FormInput
              label="Support Phone"
              value={settings.supportPhone}
              onChangeText={(text) => updateField("supportPhone", text)}
              keyboardType="phone-pad"
              maxLength={10}
            />

            <FormInput
              label="Session Timeout (minutes)"
              value={settings.sessionTimeout}
              onChangeText={(text) =>
                updateField("sessionTimeout", text.replace(/[^0-9]/g, ""))
              }
              keyboardType="number-pad"
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Enabled Features</Text>

            <SwitchRow
              label="Push Notifications"
              value={settings.enablePush}
              onValueChange={(value) => updateField("enablePush", value)}
            />

            <SwitchRow
              label="Email Alerts"
              value={settings.enableEmailAlerts}
              onValueChange={(value) => updateField("enableEmailAlerts", value)}
            />

            <SwitchRow
              label="Biometric Login"
              value={settings.biometricLogin}
              onValueChange={(value) => updateField("biometricLogin", value)}
            />

            <SwitchRow
              label="Maintenance Mode"
              value={settings.maintenanceMode}
              onValueChange={(value) => updateField("maintenanceMode", value)}
            />
          </View>

          <TouchableOpacity
            style={[styles.saveBtn, saving && { opacity: 0.7 }]}
            onPress={saveSettings}
            disabled={saving}
          >
            <Text style={styles.saveBtnText}>
              {saving ? "Saving..." : "Save Settings"}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

function FormInput({
  label,
  value,
  onChangeText,
  keyboardType = "default",
  maxLength,
}) {
  return (
    <View style={styles.inputWrap}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        maxLength={maxLength}
        placeholder={`Enter ${label}`}
        placeholderTextColor="#64748B"
      />
    </View>
  );
}

function SwitchRow({ label, value, onValueChange }) {
  return (
    <View style={styles.switchRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Switch value={value} onValueChange={onValueChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#050816",
  },
  container: {
    flex: 1,
  },
  content: {
    padding: 18,
    paddingBottom: 40,
  },
  loaderWrap: {
    flex: 1,
    backgroundColor: "#050816",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "800",
  },
  subtitle: {
    color: "#94A3B8",
    fontSize: 14,
    marginTop: 8,
    lineHeight: 20,
  },
  section: {
    backgroundColor: "#111B31",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    padding: 16,
    marginTop: 16,
  },
  sectionTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 14,
  },
  inputWrap: {
    marginBottom: 12,
  },
  inputLabel: {
    color: "#94A3B8",
    fontSize: 13,
    marginBottom: 6,
    fontWeight: "600",
  },
  input: {
    backgroundColor: "#0B1325",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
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
  infoLabel: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    flex: 1,
    marginRight: 10,
  },
  saveBtn: {
    marginTop: 18,
    backgroundColor: "#6D5DF6",
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
  },
  saveBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "800",
  },
});
