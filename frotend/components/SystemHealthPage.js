// import React from "react";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { ScrollView,StyleSheet,Text,View } from "react-native";
// import { LinearGradient } from "expo-linear-gradient";

// export default function SystemHealthPage() {
//     const stats = [
//         {value:"99.9%", label:"uptime",hint:"Excellent"},
//         {value:"142ms", label:"API Response", hint:"18ms faster"},
//         {value:"68%",label:"Storage Used", hint:"Alert at 85%"},
//         {value:"218", label:"Active Users", hint:"Peak:3pm"},
//     ];
//     const components=[
//         {name:"Database",load:"32% load",color:"#18D7C5"},
//         {name:"API Gateway",load:"48% load",color:"#6D5DF6"},
//         {name:"Storage",load:"68%",color:"#F59E0B"},
//         {name:"Push Queue",load:"15%",color:"#38BDF8"},
//         {name:"Email Service" ,load:"OK", color:"#22C55E"},
//     ];

//     const jobs =[
//         "Daily Backup . 02:00 AM",
//         "Invoice Genaration . 1st of month",
//         "Reminder SMS . 5th of month",
//         "Audit Archive . Tonight",
//     ];

//     return(
//         <SafeAreaView style={styles.safe}>
//             <LinearGradient colors={["#070B18","#091121","#050816"]} style={styles.container}>
//                 <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
//                     <Text style={styles.title}>System Health</Text>
//                     <Text style={styles.subTitle}>monitor database , API , storage, background jobs and infrastructute status.</Text>

//                     <View style={styles.statswrap}>
//                         {stats.map((item,index)=>(
//                             <View key={index} style={styles.statCard}>
//                                 <Text style={styles.statValue}>{item.value}</Text>
//                                 <Text style={styles.statLabel}>{item.label}</Text>
//                                 <Text style={styles.statHint}>{item.label}</Text>
//                             </View>
//                         ))}
//                     </View>

//                     <View style={styles.section}>
//                         <Text  style={styles.sectionTitle}>Component Status</Text>
//                         {components.map((item, index) =>(
//                             <View key={index} style={styles.rowItem}>
//                                 <Text style={styles.name}>{item.name}</Text>
//                                 <Text style={[styles.load,{color:item.color}]}>{item.load}</Text>
//                             </View>
//                         ))}   
//                     </View>

//                     <View style={styles.section}>
//                         <Text style={styles.sectionTitle}>Scheduled Jobs</Text>
//                         {jobs.map((item, index) => (
//                             <View key={index} style={styles.jobRow}>
//                                 <Text style={styles.jobText}>{item}</Text>
//                             </View>
//                         ))}
//                     </View>
//                 </ScrollView>
//             </LinearGradient>
//         </SafeAreaView>
//     );
// }

// const styles=StyleSheet.create({
//     safe:{flex:1, backgroundColor:"#050816"},
//     container:{flex:1},
//     content:{padding:18,paddingBottom:40},
//     title:{color:"#fff", fontSize:28,fontWeight:"800"},
//     subTitle:{color:"#94A3B8", fontSize:14,marginTop:8,lineHeight:20},
//     statswrap:{flexDirection:"row", flexWrap:"wrap", justifyContent:"space-between", marginTop:18},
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
//     statLabel:{color:"#94A3B8", fontSize:13,marginTop:6},
//     statHint:{color:"#18D7C5",fontSize:12,marginTop:6,fontWeight:"700"},
//     section:{
//         backgroundColor:"#111B31",
//         borderRadius:20,
//         borderWidth:1,
//         borderColor:"rgba(255,255,255,0.08)",
//         padding:16,
//         marginTop:14,
//     },
//     sectionTitle:{color:"#fff", fontSize:16,fontWeight:"800",marginBottom:14},
//     rowItem:{
//         paddingVertical:12,
//         borderBottomWidth:1,
//         borderBottomColor:"rgba(255,255,255,0.06)",
//         flexDirection:"row",
//         justifyContent:"space-between",
//     },
//     name:{color:"#fff",fontSize:15,fontWeight:"700"},
//     load:{fontSize:14,fontWeight:"800"},
//     jobRow:{
//         paddingVertical:12,
//         borderBottomWidth:1,
//         borderBottomColor:"rgba(255,255,255,0.06)",
//     },
//     jobText:{color:"#fff",fontSize:14},
// });


import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
  Alert,
  RefreshControl,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { getSystemHealthDashboard } from "../services/systemHealthService";

export default function SystemHealthPage() {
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
    { value: dashboard.summary.uptime, label: "Uptime", hint: "Excellent" },
    { value: dashboard.summary.apiResponse, label: "API Response", hint: "Live backend" },
    { value: dashboard.summary.storageUsed, label: "Storage Used", hint: "Alert at 85%" },
    { value: String(dashboard.summary.activeUsers), label: "Active Users", hint: "Current" },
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
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        >
          <Text style={styles.title}>System Health</Text>
          <Text style={styles.subTitle}>
            Monitor database, API, storage, background jobs and infrastructure status.
          </Text>

          <View style={styles.statswrap}>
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
                  <Text style={[styles.load, { color: item.color || "#18D7C5" }]}>
                    {item.componentLoad}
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
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#050816" },
  container: { flex: 1 },
  content: { padding: 18, paddingBottom: 40 },
  loaderWrap: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#050816",
  },
  title: { color: "#fff", fontSize: 28, fontWeight: "800" },
  subTitle: { color: "#94A3B8", fontSize: 14, marginTop: 8, lineHeight: 20 },
  statswrap: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", marginTop: 18 },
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
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.06)",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  name: { color: "#fff", fontSize: 15, fontWeight: "700" },
  load: { fontSize: 14, fontWeight: "800" },
  jobRow: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.06)",
  },
  jobText: { color: "#fff", fontSize: 14 },
  emptyText: { color: "#94A3B8", fontSize: 14 },
});