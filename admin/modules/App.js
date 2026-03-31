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
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import AdminSocietyConfigPage from "./components/AdminSocietyConfigPage";
import AdminRequestsPage from "./components/AdminRequestsPage";
import AdminNotificationsPage from "./components/AdminNotificationsPage";
import AdminUserManagementPage from "./components/AdminUserManagementPage";
import AdminStaffManagementPage from "./components/AdminStaffManagementPage";
import AdminAuditLogsPage from "./components/AdminAuditLogsPage";
import AdminBusinessValuePage from "./components/AdminBusinessValuePage";
import AdminSystemHealthPage from "./components/AdminSystemHealthPage";
import AdminSettingPage from "./components/AdminSettingPage";

 

const Stack = createNativeStackNavigator();

function AdminHomeScreen({ navigation }) {
  const adminMenus = [
    {
      title: "Society Configuration",
      subtitle: "Manage and update society settings",
      screen: "AdminSocietyConfig",
    },
    {
      title: "Admin Requests",
      subtitle: "Approve or reject user requests",
      screen: "AdminRequestPage",
    },
    {
      title: "Admin Notifications",
      subtitle: "View latest request notifications",
      screen: "AdminNotificationPage",
    },
    {
      title: "User Management",
      subtitle: "Approve, reject, and manage residents",
      screen: "AdminUserManagement",
    },
    {
      title: "Staff Management",
      subtitle: "Manage staff records and status",
      screen: "AdminStaffManagement",
    },
    {
      title: "Audit Logs",
      subtitle: "Review activity and audit events",
      screen: "AdminAuditLogs",
    },
    {
      title: "Business Value",
      subtitle: "Create and edit business value cards",
      screen: "BusinessValue",
    },
    {
      title: "System Health",
      subtitle: "Monitor components and jobs",
      screen: "AdminSystemHealth",
    },
    {
      title: "Settings",
      subtitle: "Manage admin and app settings",
      screen: "AdminSettings",
    },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Admin Panel</Text>
        <Text style={styles.subtitle}>
          Open and manage all admin modules from one place.
        </Text>

        {adminMenus.map((item, index) => (
          <Pressable
            key={index}
            style={styles.card}
            onPress={() => navigation.navigate(item.screen)}
          >
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="AdminHome"
          screenOptions={{
            headerStyle: {
              backgroundColor: "#4F46E5",
            },
            headerTintColor: "#FFFFFF",
            headerTitleStyle: {
              fontWeight: "700",
            },
            contentStyle: {
              backgroundColor: "#F8FAFC",
            },
          }}
        >
          <Stack.Screen
            name="AdminHome"
            component={AdminHomeScreen}
            options={{ title: "Admin Home" }}
          />
          <Stack.Screen name="AdminSocietyConfig" component={AdminSocietyConfigPage} options={{ title: "Society Configuration" }} />
          <Stack.Screen name="AdminRequestPage" component={AdminRequestsPage} options={{ title: "AdminRequestPage" }} />
          <Stack.Screen name="AdminNotificationPage" component={AdminNotificationsPage} options={{ title: "AdminNotificationPage" }} />
          <Stack.Screen name="AdminUserManagement" component={AdminUserManagementPage} options={{title:"AdminUserManagement"}} />
          <Stack.Screen name="AdminStaffManagement" component={AdminStaffManagementPage} options={{title:"AdminStaffManagement"}} />
          <Stack.Screen name="AdminAuditLogs" component={AdminAuditLogsPage} options={{title:"Admin AuditLogs "}} />
          <Stack.Screen name="BusinessValue" component={AdminBusinessValuePage} options={{title:"BusinessValue"}} />
          <Stack.Screen name="AdminSystemHealth" component={AdminSystemHealthPage} options={{title:"AdminSystemHealth"}} />
          <Stack.Screen name="AdminSettings" component={AdminSettingPage} options={{title:"AdminSettings"}} />
          
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 22,
    lineHeight: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 6,
  },
  cardSubtitle: {
    fontSize: 14,
    color: "#6B7280",
  },
});
