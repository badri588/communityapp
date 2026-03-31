// import React from "react";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { ScrollView,StyleSheet,Text,View } from "react-native";
// import { LinearGradient } from "expo-linear-gradient";
 
// export default function BusinessValuePage(){
//     const stats =[
//         {value:"100%",label:"Transparency",hint:"Audit-ready"},
//         {value:"0",label:"compliance Gaps",hint:"Fully compliant"},
//         {value:"4.8/5",label:"Admin NPS",hint:"this quarter"},
//         {value:"0",label:"Developer Dependancy",hint:"self-configurable"},
//     ];

//     const cards=[
//         {title:"Data-Driven Decisions", desc:"Every Module genarates live KPIs ad actionable data for better governance."},
//         {title:"Regulatory Complaiance", desc:"Built-in GST and admin workflow checks improve leagal and operational compliance."},
//         {title:"100% Transparency", desc:"Every user action is traceable with audit-ready history and visibility."},
//         {title:"Operational control",desc:"Society managers can configure key settings without developer dependency."},
//         {title:"Audit-Ready Reports", desc:"Export reports for finance, compliance and internal reviews easily."},
//         {title:"proactive monitoring", desc:"System Health visibility reduces unexpected issues and downtime."},
//     ];

//     return(
//         <SafeAreaView style={styles.safe}>
//             <LinearGradient colors={["#070B18","#091121","#050816"]} style={styles.container}>
//                 <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
//                     <Text style={styles.title}>Busiess Value</Text>
//                     <Text style={styles.subTitle}>Strategic value delivered through transparency, automation and strong control.</Text>

//                     <View style={styles.statswrap}>
//                         {stats.map((item,index)=>(
//                             <View key={index} style={styles.statCard}>
//                                 <Text style={styles.statValue}>{item.value}</Text>
//                                 <Text style={styles.statLabel}>{item.label}</Text>
//                                 <Text style={styles.statHint}>{item.hint}</Text>
//                             </View>
//                         ))}
//                     </View>

//                     {cards.map((item,index)=>(
//                         <View key={index} style={styles.section}>
//                             <Text style={styles.sectionTitle}>{item.title}</Text>
//                             <Text style={styles.desc}>{item.desc}</Text>
//                         </View>
//                     ))}
//                 </ScrollView>
//             </LinearGradient>
//         </SafeAreaView>
//     );
// }

// const styles =StyleSheet.create({
//     safe:{flex:1,backgroundColor:"#050816"},
//     container:{flex:1},
//     content:{padding:18,paddingBottom:40},
//     title:{color:"#fff",fontSize:28,fontWeight:"800"},
//     subTitle:{color:"#94A3B8",fontSize:14,marginTop:8,lineHeight:20},
//     statswrap:{flexDirection:"row",flexWrap:"wrap",justifyContent:"space-between",marginTop:18},
//     statCard:{
//         width:"48%",
//         backgroundColor:"#10192E",
//         borderRadius:18,
//         borderWidth:1,
//         borderColor:"rgba(255,255,255,0.08)",
//         padding:15,
//         marginBottom:12,
//     },
//     statValue:{color:"#fff",fontSize:21, fontWeight:"800"},
//     statLabel:{color:"#94A3B8",fontSize:13,marginTop:6},
//     statHint:{color:"#18D7C5",fontSize:12,marginTop:6,fontWeight:"700"},
//     section:{
//         backgroundColor:"#111B31",
//         borderRadius:20,
//         borderWidth:1,
//         borderColor:"rgba(255,255,255,0.08)",
//         padding:16,
//         marginTop:14,
//     },
//     sectionTitle:{color:"#fff",fontSize:16,fontWeight:"800",marginBottom:10},
//     desc:{color:"#94A3B8",fontSize:14,lineHeight:21},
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
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { api } from "../api";

export default function BusinessValuePage() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadBusinessValue = async () => {
    try {
      const data = await api.getBusinessValue();
      setCards(data || []);
    } catch (error) {
      console.log("Business value load error:", error.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadBusinessValue();
    const timer = setInterval(loadBusinessValue, 5000);
    return () => clearInterval(timer);
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadBusinessValue();
  };

  const stats = [
    { value: "100%", label: "Transparency", hint: "Audit-ready" },
    { value: "0", label: "Compliance Gaps", hint: "Fully compliant" },
    { value: "4.8/5", label: "Admin NPS", hint: "This quarter" },
    { value: "0", label: "Developer Dependency", hint: "Self-configurable" },
  ];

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
          <Text style={styles.title}>Business Value</Text>
          <Text style={styles.subTitle}>
            Strategic value delivered through transparency, automation and strong control.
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

          {loading ? (
            <ActivityIndicator size="large" color="#18D7C5" style={{ marginTop: 30 }} />
          ) : cards.length === 0 ? (
            <Text style={styles.emptyText}>No business value data found.</Text>
          ) : (
            cards.map((item) => (
              <View key={item.id} style={styles.section}>
                <Text style={styles.sectionTitle}>{item.title}</Text>
                <Text style={styles.desc}>{item.description}</Text>
                <Text style={styles.metric}>
                  {item.metricValue} • {item.metricHint}
                </Text>
              </View>
            ))
          )}
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#050816" },
  container: { flex: 1 },
  content: { padding: 18, paddingBottom: 40 },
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
  sectionTitle: { color: "#fff", fontSize: 16, fontWeight: "800", marginBottom: 10 },
  desc: { color: "#94A3B8", fontSize: 14, lineHeight: 21 },
  metric: { color: "#18D7C5", fontSize: 13, marginTop: 10, fontWeight: "700" },
  emptyText: { color: "#94A3B8", marginTop: 20, textAlign: "center" },
});