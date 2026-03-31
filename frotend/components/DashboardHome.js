import React from "react";  
import { ScrollView,StyleSheet,Text,Pressable,View} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

const modules =[
    {
    title:"society Configuration",
    subtitle:"Branding , GST, operations",
    icon:"business-outline",
    route:"SocietyConfiguration",
},
{
    title:"User Management",
    subtitle:"Residents, roles, access",
    icon:"people-outline",
    route:"UserManagement",
},
{
    title:"staff Management",
    subtitle:"Attendance, payroll, shifts",
    icon:"person-circle-outline",
    route:"Staffmanagement",
},
{
    title:"Audit Logs",
    subtitle:"Track System actions",
    icon:"document-text-outline",
    route:"AuditLogs",
},
{
    title:"System Health",
    subtitle:"API,DB, storage monitoring",
    icon:"pulse-outline",
    route:"SystemHealth",
},
{
    title:"Business value",
    subtitle:"Insights and Transparency",
    icon:"bar-chart-outline",
    route:"BusinessValue",
},
{
    title:"Settings",
    subtitle:"Admin and app controls",
    icon:"settings-outline",
    route:"settings",
},
];

export default function DashboardHome({navigation}){
    return(
        <SafeAreaView style={styles.safe}>
            <LinearGradient colors={["#070B18", "#091121","#050816"]} style={styles.container}>
                <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                    <Text style={styles.smallTitle}>SocietyOS Admin</Text>
                    <Text style={styles.mainTitle}>Premium Admin Dashboard</Text>
                    <Text style={styles.subtitle}>Open each section as a separate page with smooth navigation and clean premium UI</Text>

                    <View style={{marginTop:18}}>
                        {modules.map((item,index)=>(
                            <Pressable key={index}
                            style={({pressed}) => [styles.card,pressed && {opacity:0.9}]}
                            onPress={() => navigation.navigate(item.route)}>
                                <View style={styles.iconBox}>
                                    <Ionicons name={item.icon} size={22} color="#18D7C5"/>
                                </View>
                                <View style={{flex:1}}>
                                    <Text style={styles.cardTitle}>{item.title}</Text>
                                    <Text style={styles.cardSub}>{item.subtitle}</Text>
                                </View>
                                <Ionicons name="chevron-forward" size={20} color="#94A3BB"/>
                            </Pressable>
                        ))}
                    </View>
                </ScrollView>
            </LinearGradient>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safe:{flex:1, backgroundColor:"#050816"},
    container:{flex:1},
    content:{padding:18,paddingBottom:30},
    smallTitle:{color:"#18D7C5",
        fontSize:12,
        fontWeight:"700",
        letterSpacing:1.2,
        textTransform:"uppercase",
    },
    mainTitle:{
        color:"#fff",
        fontSize:28,
        fontWeight:"800",
        marginTop:10,
    },
    subtitle:{
        color:"#94A3B8",
        fontSize:14,
        marginTop:8,
        lineHeight:21,
    },
    card:{
        backgroundColor:"#10192E",
        //  backgroundColor:"#F2F5F9",
        borderRadius:20,
        borderWidth:1,
        borderColor:"rgba(255,255,255,0.08)",
        padding:16,
        flexDirection:"row",
        alignItems:"center",
        marginBottom:14,
    },
    iconBox:{
        width:48,
        height:48,
        borderRadius:16,
        backgroundColor:"rgba(24,215,197,0.12)",
        justifyContent:"center",
        alignItems:"center",
        marginRight:14,
    },
    cardTitle:{
        color:"#fff",
        fontSize:16,
        fontWeight:"700",
    },
    cardSub:{
        color:"#94A3B8",
        fontSize:13,
        marginTop:4,
    },
});
