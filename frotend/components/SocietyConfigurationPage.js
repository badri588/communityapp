// import React, { useState } from "react";
//  import { ScrollView,
//     StyleSheet,Text,View,TextInput,Pressable,
//     Switch,Alert, } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { LinearGradient } from "expo-linear-gradient";

// export default function SocietyConfigurationPage(){
//     const[form,setForm] =useState({
//         societyName:"Green Vally Heights",
//         registrationNo:"AP/40/203",
//         cityState:"hyderabad,TS",
//         contactEmail:"admin@gvh.com",
//         phone:9876543210,
//         operatingHours:"09:00 - 18:00",
//         gstNumber:"27AABCU9603R1ZX",
//         taxRate:"18%",
//         darkMode:true,
//     });

//     const [errors, setErrors] = useState({});
//     const updateField =(key,value) => {
//         setForm({...form,[key]:value});
//         setErrors({...errors,[key]:""});
//     };

//     const validate =() =>{
//         let e ={};

//         if (!form.societyName.trim()) e.societyName="Society name is required";
//         if (!form.registrationNo.trim()) e.registrationNo="Registration no is required";
//         if (!form.cityState.trim()) e.cityState="City/State is required";

//         if (!form.contactEmail.trim()) {e.contactEmail="Email is required";}
//         else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contactEmail)){
//             e.contactEmail="Enter valid email";
//         }

//         if(!/^[6-9]\d{9}$/.test(form.phone)) {
//             e.phone="Enter valid 10-digit mobile number";
//         }

//         if(!/^([01]\d|2[0-3]):([0-5]\d)\s?-\s?([01]\d|2[0-3]):([0-5]\d)$/.test(form.operatingHours)){
//          e.operatingHours="Use HH:MM-HH:MM format";
//         }

//         if(!/^[0-9]{2}[A_Z]{5}[0-9]{4}[A-Z][A-Z0-9]{3}$/.test(form.gstNumber)){
//             e.gstNumber="Enter valid GST number";
//         }
//         if (!form.taxRate.trim()) e.taxRate="Tax rate is required";

//         setErrors(e);
//         return Object.keys(e).length === 0;
//     };

//     const onSave = () => {
//         if(!validate()) {
//             Alert.alert("validation Error", "please correct the Highlighted fields.");
//             return;
//         }
//         Alert.alert("Success", "Society configuration saved successfully.");
//     };

//     const stats=[
//         {value:"247",label:"Total Units", hint:"3 new this month"},
//         {value:"18%",label:"GST RAte",hint:"configured"},
//         {value:"6",label:"Holidays",hint:"This year"},
//         {value:"9-6", label:"Office Hours", hint:"mon-sat"},
//     ];

//     return(
//         <SafeAreaView style={styles.safe}>
//             <LinearGradient colors={["#070B18","#091121","#050816"]} style={styles.container}>
//                 <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
//                     <Text style={styles.title}>Society Configuration</Text>
//                     <Text style={styles.subTitle}>Manage core society details, branding and operational settings.</Text>

//                     <View style={styles.statsWrap}>
//                         {stats.map((item,index)=>(
//                             <View key={index} style={styles.statCard}>
//                                 <Text style={styles.statValue}>{item.value}</Text>
//                                 <Text style={styles.statLabel}>{item.label}</Text>
//                                 <Text style={styles.statHint}>{item.hint}</Text>
//                             </View>
//                         ))}
//                     </View>

//                     <View style={styles.section}>
//                         <Text style={styles.sectionTitle}>Basic Details</Text>

//                         <Input label="Society Name" value={form.societyName} onChangeText={(v)=> updateField("societyName",v)} error={errors.societyName}/>
//                         <Input label="Registration No." value={form.registrationNo} onChangeText={(v)=> updateField("registrationNo",v)} error={errors.registrationNo} />
//                         <Input label="City/State" value={form.cityState} onChangeText={(v)=> updateField("cityState",v)} error={errors.cityState}/>
//                         <Input label="Contact Email" value={form.contactEmail} onChangeText={(v) => updateField("contactEmail",v)} error={errors.contactEmail} keyboardType="email-address"/>
//                         <Input label="Phone" value={form.phone} onChangeText={(v) => updateField("phone",v.replace(/[^0-9]/g,""))} error={errors.phone} keyboardType="phone-pad" />
//                     </View>

//                     <View style={styles.section}>
//                         <Text style={styles.sectionTitle}>Operational Settings</Text>
//                           <Input label ="Operating Hours" value={form.operatingHours} onChangeText={(v) => updateField("operatingHours",v)} error={errors.operatingHours} />
//                           <Input label="GST Number" value={form.gstNumber} onChangeText={(v) => updateField("gstNumber", v.toUpperCase())} error={errors.gstNumber} />
//                           <Input label="Tax Rate" value={form.taxRate} onChangeText={(v) => updateField("taxRate",v)} error={errors.taxRate}/>

//                           <View style={styles.switchRow}>
//                             <Text style={styles.switchText}>Dark Mode App</Text>
//                             <Switch value={form.darkMode}
//                             onValueChange={(v)=> updateField("darkMode",v)}
//                             trackColor={{false:"#374151", true:"#6D5DF6"}}
//                             thumbColor="#fff"/>
//                           </View>
//                     </View>
//                     <Pressable style={styles.button} onPress={onSave}>
//                         <Text style={styles.buttonText}>Save Configration</Text>
//                     </Pressable>
//                 </ScrollView>
//             </LinearGradient>
//         </SafeAreaView>
//     );
//  }

//  function Input({label, error, ...props}) {
//     return(
//         <View style={{marginBottom:14}}>
//             <Text style={styles.inputLabel}>{label}</Text>
//             <TextInput 
//             {...props} 
//             placeholderTextColor="#6B7280"
//             style={[styles.input,error && {borderColor:"#EF4444"}]}
//             />
//             {!!error && <Text style={styles.errorText}>{error}</Text>}
//         </View>
//     );
//  }

//  const styles =StyleSheet.create({
//     safe:{flex:1,backgroundColor:"#050816"},
//     container:{flex:1},
//     content:{padding:18,paddingBottom:40},
//     title:{color:"#fff", fontSize:28, fontWeight:"800"},
//     subTitle:{color:"#94A3B8", fontSize:14, marginTop:8,lineHeight:20},
//     statsWrap:{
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
//     statLabel:{color:"#94A3B8" ,fontSize:13,marginTop:6},
//     statHint:{color:"#18D7C5", fontSize:12, marginTop:6, fontWeight:"700"},
//     section:{
//         backgroundColor:"#111B31",
//         borderRadius:20,
//         borderWidth:1,
//         borderColor:"rgba(255,255,255,0.08)",
//         padding:16,
//         marginTop:14,
//     },
//     sectionTitle:{color:"#fff", fontSize:16, fontWeight:"800",marginBottom:14},
//     inputLabel:{color:"#94A3B8", fontSize:13,marginBottom:8,fontWeight:"600"},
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
//     errorText:{color:"#EF4444", fontSize:12, marginTop:6,fontWeight:"600"},
//     switchRow:{
//         backgroundColor:"#0B1325",
//         borderRadius:14,
//         borderWidth:1,
//         borderColor:"rgba(255,255,255,0.08)",
//         padding:14,
//         flexDirection:"row",
//         justifyContent:"space-between",
//         alignItems:"center",
//         marginTop:4,
//     },
//     switchText:{color:"#fff", fontSize:15, fontWeight:"700"},
//     button:{
//         backgroundColor:"#6D5DF6",
//         borderRadius:16,
//         paddingVertical:15,
//         alignItems:"center",
//         marginTop:18,
//     },
//     buttonText:{color:"#fff" , fontSize:15, fontWeight:"800"},
//  });



import React, { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  Switch,
  Alert,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { getSocietyConfig, saveSocietyConfig } from "../services/societyService";

export default function SocietyConfigurationPage() {
  const [form, setForm] = useState({
    societyName: "",
    registrationNo: "",
    cityState: "",
    contactEmail: "",
    phone: "",
    operatingHours: "",
    gstNumber: "",
    taxRate: "",
    darkMode: true,
    totalUnits: 0,
    holidayCount: 0,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  useEffect(() => {
    loadConfig();
  }, []);

  const loadConfig = async () => {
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
          darkMode: data.darkMode ?? true,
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

  const validate = () => {
    const e = {};

    if (!form.societyName.trim()) e.societyName = "Society name is required";
    if (!form.registrationNo.trim()) e.registrationNo = "Registration no is required";
    if (!form.cityState.trim()) e.cityState = "City/State is required";

    if (!form.contactEmail.trim()) {
      e.contactEmail = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contactEmail)) {
      e.contactEmail = "Enter valid email";
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      e.phone = "Enter valid 10-digit mobile number";
    }

    if (!/^([01]\d|2[0-3]):([0-5]\d)\s?-\s?([01]\d|2[0-3]):([0-5]\d)$/.test(form.operatingHours)) {
      e.operatingHours = "Use HH:MM - HH:MM format";
    }

    if (!/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][A-Z0-9]{3}$/.test(form.gstNumber)) {
      e.gstNumber = "Enter valid GST number";
    }

    if (!form.taxRate.trim()) e.taxRate = "Tax rate is required";

    if (Number(form.totalUnits) < 0) e.totalUnits = "Total units must be 0 or more";
    if (Number(form.holidayCount) < 0) e.holidayCount = "Holiday count must be 0 or more";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSave = async () => {
    if (!validate()) {
      Alert.alert("Validation Error", "Please correct the highlighted fields.");
      return;
    }

    try {
      setSaving(true);

      const payload = {
        ...form,
        gstNumber: form.gstNumber.toUpperCase(),
        totalUnits: Number(form.totalUnits),
        holidayCount: Number(form.holidayCount),
      };

      await saveSocietyConfig(payload);
      Alert.alert("Success", "Society configuration saved successfully.");
      loadConfig();
    } catch (error) {
      Alert.alert("Error", error.message);
    } finally {
      setSaving(false);
    }
  };

  const stats = [
    { value: String(form.totalUnits || 0), label: "Total Units", hint: "Configured" },
    { value: form.taxRate || "0%", label: "GST Rate", hint: "Configured" },
    { value: String(form.holidayCount || 0), label: "Holidays", hint: "This year" },
    { value: form.operatingHours || "-", label: "Office Hours", hint: "Configured" },
  ];

  if (loading) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.loaderWrap}>
          <ActivityIndicator size="large" color="#6D5DF6" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient colors={["#070B18", "#091121", "#050816"]} style={styles.container}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Society Configuration</Text>
          <Text style={styles.subTitle}>
            Manage core society details, branding and operational settings.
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
            <Text style={styles.sectionTitle}>Basic Details</Text>

            <Input label="Society Name" value={form.societyName} onChangeText={(v) => updateField("societyName", v)} error={errors.societyName} />
            <Input label="Registration No." value={form.registrationNo} onChangeText={(v) => updateField("registrationNo", v)} error={errors.registrationNo} />
            <Input label="City/State" value={form.cityState} onChangeText={(v) => updateField("cityState", v)} error={errors.cityState} />
            <Input label="Contact Email" value={form.contactEmail} onChangeText={(v) => updateField("contactEmail", v)} error={errors.contactEmail} keyboardType="email-address" autoCapitalize="none" />
            <Input label="Phone" value={form.phone} onChangeText={(v) => updateField("phone", v.replace(/[^0-9]/g, ""))} error={errors.phone} keyboardType="phone-pad" />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Operational Settings</Text>

            <Input label="Operating Hours" value={form.operatingHours} onChangeText={(v) => updateField("operatingHours", v)} error={errors.operatingHours} />
            <Input label="GST Number" value={form.gstNumber} onChangeText={(v) => updateField("gstNumber", v.toUpperCase())} error={errors.gstNumber} autoCapitalize="characters" />
            <Input label="Tax Rate" value={form.taxRate} onChangeText={(v) => updateField("taxRate", v)} error={errors.taxRate} />
            <Input label="Total Units" value={String(form.totalUnits)} onChangeText={(v) => updateField("totalUnits", v.replace(/[^0-9]/g, ""))} error={errors.totalUnits} keyboardType="numeric" />
            <Input label="Holiday Count" value={String(form.holidayCount)} onChangeText={(v) => updateField("holidayCount", v.replace(/[^0-9]/g, ""))} error={errors.holidayCount} keyboardType="numeric" />

            <View style={styles.switchRow}>
              <Text style={styles.switchText}>Dark Mode App</Text>
              <Switch
                value={form.darkMode}
                onValueChange={(v) => updateField("darkMode", v)}
                trackColor={{ false: "#374151", true: "#6D5DF6" }}
                thumbColor="#fff"
              />
            </View>
          </View>

          <Pressable style={styles.button} onPress={onSave} disabled={saving}>
            <Text style={styles.buttonText}>{saving ? "Saving..." : "Save Configuration"}</Text>
          </Pressable>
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
  loaderWrap: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#050816" },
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },
  switchText: { color: "#fff", fontSize: 15, fontWeight: "700" },
  button: {
    backgroundColor: "#6D5DF6",
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 18,
  },
  buttonText: { color: "#fff", fontSize: 15, fontWeight: "800" },
});