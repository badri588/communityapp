// import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, Text, View } from 'react-native';

// export default function App() {
//   return (
//     <View style={styles.container}>
//       <Text>Open up App.js to start working on your app!</Text>
//       <StatusBar style="auto" />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });




import "react-native-gesture-handler";
import React from "react";
import { NavigationContainer,DefaultTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import DashboardHome from "./components/DashboardHome";
import SocietyConfigurationPage from "./components/SocietyConfigurationPage";
import UserManagementPage from "./components/UserManagementPage";
import StaffManagemetPage from "./components/StaffManagementPage";
import AuditLogsPage from "./components/AuditLogsPage";
import SystemHealthPage from "./components/SystemHealthPage";
import BusinessValuePage from "./components/BusinessValuePage";
import SettingsPage from "./components/SettingsPage";



const Stack = createNativeStackNavigator();

const colors = {
  bg:"#050816",
  card:"#0e1528",
  text:"#f8fafc",
  border:"rgba(255,255,255,0.08)",
  primary:"#6d5df6"
};

const navTheme ={
  ...DefaultTheme,
  colors:{
    ...DefaultTheme.colors,
    background:colors.bg,
    card:colors.card,
    text:colors.text,
    border:colors.border,
    primary:colors.primary,
  },
};

export default function App() {
  return(
    <NavigationContainer theme={navTheme}>
      <StatusBar style="light"/>
      <Stack.Navigator initialRouteName="DashboardHome"
      screenOptions={{
        headerStyle:{backgroundColor:"#08101f"},
        headerTitleStyle:{color:"#fff", fontWeight:"800"},
        headerTintColor:"#fff",
        contentStyle:{backgroundColor:"#050816"},
        animation:"slide_from_right",
      }}>
        <Stack.Screen name="DashboardHome" component={DashboardHome}  options={{ title: "Dashboard" }} />
        <Stack.Screen name="SocietyConfiguration" component={SocietyConfigurationPage} options={{title:"SocietyConfiguration"}} />
        <Stack.Screen name="UserManagement" component={UserManagementPage} options={{title:"UserManagement"}}/>
        <Stack.Screen name="Staffmanagement" component={StaffManagemetPage} options={{title:"Staffmanagement"}} />
        <Stack.Screen name="AuditLogs" component={AuditLogsPage} options={{title:"AuditlogPage"}} />
        <Stack.Screen name="SystemHealth" component={SystemHealthPage} options={{title:"SystemHealth"}} />
        <Stack.Screen name="BusinessValue" component={BusinessValuePage} options={{title:"BusinessValu"}} />
        <Stack.Screen name="settings" component={SettingsPage} options={{title:"settings"}}/>
      </Stack.Navigator>
    </NavigationContainer>
  )
}
