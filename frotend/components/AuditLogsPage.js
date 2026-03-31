// import React from "react";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { ScrollView,StyleSheet,Text,View } from "react-native";
// import { LinearGradient } from "expo-linear-gradient";
 
// export default function AuditLogsPage() {
//     const stats =[
//         {value:"1,482", label:"Events Today", hint:"+12% vs yesterday"},
//         {value:"3",label:"Suspious IPs", hint:"flagged"},
//         {value:"47" ,label:"Data Changes",hint:"this week",},
//         {value:"99.8%", label:"Log Integrity", hint:"Verified"},
//     ];

//     const logs =[
//         {time:"10:42:33", text:"Arjun attempted login from blocked IP", color:"#EF4444"},
//         {time:"10:38:11", text:"Admin updated maintenance charge for block C", color:"#18D7C5"},
//         {time:"10:30:05", text:"priya logged in from mobile app", color:"#6D5DF6"},
//         {time:"10:18:22", text:"Accountant genarated GST report for Q4 2024", color:"#38BDF8"},
//         {time:"10:05:47", text:"Admi added new resident - sunitha nair", color:"#F59E0B"},
//     ];

//     return(
//         <SafeAreaView style={styles.safe}>
//             <LinearGradient colors={["#070B18","#091121","#050816"]} style={styles.container}>
//                 <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
//                     <Text style={styles.title}>Audit Logs</Text>
//                     <Text style={styles.subTitle}> View compleate activity trail, user action and important system changes.</Text>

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
//                         <Text style={styles.sectionTitle}>Live Activity Log</Text>
//                         {logs.map((item,index)=>(
//                             <View key={index} style={styles.logRow}>
//                                 <View style={[styles.dot,{backgroundColor: item.color}]} />
//                                     <View style={{flex:1}}>
//                                         <Text style={styles.time}>{item.time}</Text>
//                                         <Text style={styles.logText}>{item.text}</Text>
//                                     </View>
//                                </View>
//                              ))}
//                             </View>
//                 </ScrollView>
//             </LinearGradient>
//         </SafeAreaView>
//     );
// }

// const styles =StyleSheet.create({
//     safe:{flex:1, backgroundColor:"#050816"},
//     container:{flex:1},
//     content:{padding:18,paddingBottom:40},
//     title:{color:"#fff",fontSize:28,fontWeight:"800"},
//     subTitle:{color:"#94A3B8", fontSize:14, marginTop:8, lineHeight:20},
//     statswrap:{flexDirection:"row", flexWrap:"wrap", justifyContent:"space-between", marginTop:18},
//     statCard:{width:"48%",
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
//     logRow:{flexDirection:"row", alignItems:"flex-start", marginBottom:16},
//     dot:{width:10,height:10,borderRadius:999, marginTop:6, marginRight:12},
//     time:{color:"#7C8AA5",fontSize:12,fontWeight:"700",marginBottom:4},
//     logText:{color:"#E5E7EB", fontSize:14, lineHeight:20},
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
import { getAuditDashboard } from "../services/auditLogService";

export default function AuditLogsPage() {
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
      hint: "Live from backend",
    },
    {
      value: String(dashboard.suspiciousCount),
      label: "Suspicious Events",
      hint: "Warning / Error",
    },
    {
      value: String(dashboard.dataChangesThisWeek),
      label: "Data Changes",
      hint: "Last 7 days",
    },
    {
      value: `${dashboard.logIntegrity}%`,
      label: "Log Integrity",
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
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          <Text style={styles.title}>Audit Logs</Text>
          <Text style={styles.subTitle}>
            View complete activity trail, user actions and important system changes.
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
            <Text style={styles.sectionTitle}>Live Activity Log</Text>

            {dashboard.logs.length === 0 ? (
              <Text style={styles.emptyText}>No audit logs available.</Text>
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
                    <Text style={styles.levelText}>{item.level}</Text>
                  </View>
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
  statswrap: {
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
  logRow: { flexDirection: "row", alignItems: "flex-start", marginBottom: 16 },
  dot: { width: 10, height: 10, borderRadius: 999, marginTop: 6, marginRight: 12 },
  time: { color: "#7C8AA5", fontSize: 12, fontWeight: "700", marginBottom: 4 },
  logText: { color: "#E5E7EB", fontSize: 14, lineHeight: 20 },
  levelText: { color: "#94A3B8", fontSize: 12, marginTop: 4, fontWeight: "700" },
  emptyText: { color: "#94A3B8", fontSize: 14 },
});