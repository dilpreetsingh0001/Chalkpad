// // 2 - CONATAINS ICONS
// import {
//     View,
//     Text,
//     StyleSheet,
//     Image,
//     FlatList,
//     Pressable,
//     Animated,
//   } from "react-native";
//   import { LinearGradient } from "expo-linear-gradient";
//   import { useRef } from "react";
//   import { MaterialIcons, FontAwesome5 } from "@expo/vector-icons";
  
//   /* ===== DATA ===== */
//   const settings = [
//     {
//       title: "Session",
//       icon: <MaterialIcons name="sync" size={28} color="#4CAF50" />,
//     },
//     {
//       title: "Change Password",
//       icon: <MaterialIcons name="lock" size={28} color="#3498db" />,
//     },
//     {
//       title: "Privacy",
//       icon: <MaterialIcons name="security" size={28} color="#e74c3c" />,
//     },
//     {
//       title: "Reset Notifications",
//       icon: <MaterialIcons name="notifications-off" size={28} color="#888" />,
//     },
//     {
//       title: "Logout",
//       icon: <FontAwesome5 name="chart-pie" size={26} color="#555" />,
//     },
//   ];
  
//   /* ===== MAIN ===== */
//   export default function Profile() {
//     return (
//       <View style={styles.container}>
  
//         {/* HEADER */}
//         <LinearGradient
//           colors={["#5a8dee", "#3b6edc"]}
//           style={styles.header}
//         >
//           <Image
//             source={{ uri: "https://i.pravatar.cc/150" }}
//             style={styles.avatar}
//           />
  
//           <Text style={styles.name}>DILPREET SINGH</Text>
  
//           <Text style={styles.roll}>
//             Roll No: 2210990286, 2022-BE-CSE-8 SEM 8 SEM
//           </Text>
  
//           <Text style={styles.profile}>Profile</Text>
//         </LinearGradient>
  
//         {/* SETTINGS */}
//         <Text style={styles.sectionTitle}>Settings</Text>
  
//         <FlatList
//           data={settings}
//           keyExtractor={(item, index) => index.toString()}
//           numColumns={3}
//           contentContainerStyle={styles.grid}
//           renderItem={({ item }) => (
//             <Card icon={item.icon} title={item.title} />
//           )}
//         />
//       </View>
//     );
//   }
  
//   /* ===== CARD ===== */
//   function Card({ icon, title }: any) {
//     const scale = useRef(new Animated.Value(1)).current;
  
//     const onPressIn = () => {
//       Animated.spring(scale, {
//         toValue: 0.95,
//         useNativeDriver: true,
//       }).start();
//     };
  
//     const onPressOut = () => {
//       Animated.spring(scale, {
//         toValue: 1,
//         useNativeDriver: true,
//       }).start();
//     };
  
//     return (
//       <Pressable onPressIn={onPressIn} onPressOut={onPressOut}>
//         <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
//           {icon}
//           <Text style={styles.cardText}>{title}</Text>
//         </Animated.View>
//       </Pressable>
//     );
//   }
  
//   /* ===== STYLES ===== */
//   const styles = StyleSheet.create({
//     container: {
//       flex: 1,
//       backgroundColor: "#f5f6fa",
//     },
  
//     /* HEADER */
//     header: {
//       paddingVertical: 45,
//       alignItems: "center",
//       borderBottomLeftRadius: 25,
//       borderBottomRightRadius: 25,
//     },
  
//     avatar: {
//       width: 95,
//       height: 95,
//       borderRadius: 15,
//       borderWidth: 3,
//       borderColor: "#fff",
//       marginBottom: 12,
//     },
  
//     name: {
//       color: "#fff",
//       fontSize: 20,
//       fontWeight: "700",
//       letterSpacing: 0.5,
//     },
  
//     roll: {
//       color: "#dfe6e9",
//       fontSize: 13,
//       marginTop: 5,
//       textAlign: "center",
//     },
  
//     profile: {
//       color: "#fff",
//       fontSize: 15,
//       marginTop: 6,
//     },
  
//     sectionTitle: {
//       fontSize: 18,
//       fontWeight: "600",
//       marginHorizontal: 18,
//       marginTop: 20,
//       marginBottom: 10,
//     },
  
//     /* GRID */
//     grid: {
//       paddingHorizontal: 10,
//     },
  
//     /* CARD */
//     card: {
//       flex: 1,
//       aspectRatio: 1,   // 🔥 perfect square
//       margin: 6,
//       backgroundColor: "#fff",
//       borderRadius: 16,
//       alignItems: "center",
//       justifyContent: "center",
  
//       elevation: 3,
//     },
  
//     cardText: {
//       fontSize: 13,
//       marginTop: 8,
//       textAlign: "center",
//       fontWeight: "500",
//     },
//   });


// 1 - WITHOUT ICONES
import { View, Text, StyleSheet, Image, ScrollView } from "react-native";

export default function Profile() {
  return (
    <ScrollView style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <Image
          source={
            require("../../assets/images/dilpreet.jpg") // replace with your image
          }
          style={styles.avatar}
        />

        <Text style={styles.name}>DILPREET SINGH</Text>

        <Text style={styles.roll}>
          Roll No: 2210990386, 2022-BE-CSE-8 SEM 8 SEM
        </Text>

        <Text style={styles.profileText}>Profile</Text>
      </View>

      {/* SETTINGS */}
      <Text style={styles.sectionTitle}>Settings</Text>

      <View style={styles.grid}>
        
        {card("Session")}
        {card("Change Password")}
        {card("Privacy")}
        {card("Reset Notifications")}
        {card("Logout")}

      </View>
    </ScrollView>
  );
}

function card(title: string) {
  return (
    <View style={styles.card}>
      <View style={styles.iconPlaceholder} />
      <Text style={styles.cardText}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5"
  },

  // HEADER
  header: {
    backgroundColor: "#4a6cf7",
    paddingVertical: 40,
    alignItems: "center",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 15,
    borderWidth: 3,
    borderColor: "#fff",
    marginBottom: 15
  },

  name: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold"
  },

  roll: {
    color: "#e0e0e0",
    marginTop: 5,
    textAlign: "center"
  },

  profileText: {
    color: "#fff",
    marginTop: 8,
    fontSize: 16
  },

  // SECTION
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    margin: 20
  },

  // GRID
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 15
  },

  card: {
    width: "47%",
    backgroundColor: "#fff",
    padding: 20,
    marginBottom: 15,
    borderRadius: 15,
    alignItems: "center",

    // shadow (iOS + Android)
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5
  },

  iconPlaceholder: {
    width: 50,
    height: 50,
    backgroundColor: "#eee",
    borderRadius: 10,
    marginBottom: 10
  },

  cardText: {
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center"
  }
});