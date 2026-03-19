// // 3 
// import {
//     View,
//     Text,
//     StyleSheet,
//     Image,
//     FlatList,
//     Pressable,
//     Animated,
//     ScrollView,
//   } from "react-native";
//   import { LinearGradient } from "expo-linear-gradient";
//   import { useRef } from "react";
//   import { MaterialIcons, FontAwesome5 } from "@expo/vector-icons";
  
//   /* ===== DATA ===== */
//   const frequently = [
//     { title: "Grade Card", icon: <FontAwesome5 name="id-card" size={22} color="#ff7f50" /> },
//     { title: "Fee Payment History", icon: <MaterialIcons name="payments" size={22} color="#3498db" /> },
//     { title: "Attendance", icon: <MaterialIcons name="assignment" size={22} color="#2ecc71" /> },
//     { title: "Apply Duty/Medical Leave", icon: <MaterialIcons name="folder" size={22} color="#2980b9" /> },
//   ];
  
//   const academics = [
//     { title: "Time Table", icon: <MaterialIcons name="calendar-month" size={22} color="#e84393" /> },
//     { title: "Attendance Subjectwise", icon: <MaterialIcons name="account-tree" size={22} color="#0984e3" /> },
//     { title: "Subjects", icon: <MaterialIcons name="folder" size={22} color="#f39c12" /> },
//   ];
  
//   const leave = [
//     { title: "Apply Duty/Medical Leave", icon: <MaterialIcons name="folder" size={22} color="#2980b9" /> },
//     { title: "Apply Gatepass", icon: <MaterialIcons name="folder-copy" size={22} color="#2980b9" /> },
//     { title: "View Details Gatepass", icon: <MaterialIcons name="send" size={22} color="#e74c3c" /> },
//   ];
  
//   const fees = [
//     "Fee for JanJun2026",
//     "Fee for JanJun2023",
//     "Fee for Jul-Dec2023",
//     "Fee for JanJun2024",
//     "Fee for Jul-Dec2024",
//     "Fee for JanJun2025",
//     "Fee for Jul-Dec2025",
//   ];
  
//   /* ===== MAIN ===== */
//   export default function Menu() {
//     return (
//       <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
  
//         {/* HEADER */}
//         <LinearGradient colors={["#5a8dee", "#3b6edc"]} style={styles.header}>
//           <Image
//             source={{ uri: "https://i.pravatar.cc/150" }}
//             style={styles.avatar}
//           />
//           <Text style={styles.name}>DILPREET SINGH</Text>
//           <Text style={styles.roll}>
//             Roll No: 2210990286, 2022-BE-CSE-8 SEM 8 SEM
//           </Text>
//           <Text style={styles.role}>Student</Text>
//         </LinearGradient>
  
//         {/* SECTIONS */}
//         <Section title="Frequently Used" data={frequently} />
//         <Section title="Academics" data={academics} />
  
//         {/* FEES */}
//         <Text style={styles.sectionTitle}>Fees</Text>
//         <FlatList
//           data={fees}
//           keyExtractor={(item, index) => index.toString()}
//           numColumns={3}
//           scrollEnabled={false}
//           contentContainerStyle={styles.grid}
//           renderItem={({ item }) => <FeeCard title={item} />}
//         />
  
//         {/* LEAVE */}
//         <Section title="Leave" data={leave} />
  
//         {/* GREETINGS */}
//         <Section
//           title="Greetings"
//           data={[
//             {
//               title: "Greetings",
//               icon: <MaterialIcons name="chat" size={22} color="#f39c12" />,
//             },
//           ]}
//         />
//       </ScrollView>
//     );
//   }
  
//   /* ===== SECTION ===== */
//   function Section({ title, data }: any) {
//     return (
//       <View>
//         <Text style={styles.sectionTitle}>{title}</Text>
  
//         <FlatList
//           data={data}
//           keyExtractor={(item, index) => index.toString()}
//           numColumns={3}
//           scrollEnabled={false}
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
//           <Text style={styles.text}>{title}</Text>
//         </Animated.View>
//       </Pressable>
//     );
//   }
  
//   /* ===== FEE CARD ===== */
//   function FeeCard({ title }: any) {
//     return (
//       <View style={styles.card}>
//         <View style={styles.circle}>
//           <MaterialIcons name="bar-chart" size={18} color="#fff" />
//         </View>
//         <Text style={styles.text}>{title}</Text>
//       </View>
//     );
//   }
  
//   /* ===== STYLES ===== */
//   const styles = StyleSheet.create({
//     container: {
//       flex: 1,
//       backgroundColor: "#f5f6fa",
//     },
  
//     header: {
//       paddingVertical: 45,
//       alignItems: "center",
//       borderBottomLeftRadius: 25,
//       borderBottomRightRadius: 25,
//     },
  
//     avatar: {
//       width: 100,
//       height: 100,
//       borderRadius: 15,
//       borderWidth: 3,
//       borderColor: "#fff",
//       marginBottom: 12,
//     },
  
//     name: {
//       color: "#fff",
//       fontSize: 22,
//       fontWeight: "bold",
//     },
  
//     roll: {
//       color: "#dfe6e9",
//       marginTop: 5,
//     },
  
//     role: {
//       color: "#fff",
//       marginTop: 6,
//     },
  
//     sectionTitle: {
//       fontSize: 18,
//       fontWeight: "600",
//       marginHorizontal: 20,
//       marginTop: 25,
//       marginBottom: 10,
//     },
  
//     grid: {
//       paddingHorizontal: 10,
//     },
  
//     card: {
//       flex: 1,
//       aspectRatio: 1,          // 🔥 PERFECT SQUARE FIX
//       margin: 6,
//       backgroundColor: "#fff",
//       borderRadius: 16,
//       alignItems: "center",
//       justifyContent: "center",
//       elevation: 3,
//     },
  
//     text: {
//       fontSize: 12,
//       textAlign: "center",
//       marginTop: 6,
//     },
  
//     circle: {
//       width: 35,
//       height: 35,
//       borderRadius: 20,
//       backgroundColor: "#f5c542",
//       justifyContent: "center",
//       alignItems: "center",
//     },
//   });
  

// // 2 MARGIN ISSUE
//   import {
//     View,
//     Text,
//     StyleSheet,
//     Image,
//     ScrollView,
//     Pressable,
//     Animated,
//   } from "react-native";
//   import { LinearGradient } from "expo-linear-gradient";
//   import { useRef } from "react";
//   import { MaterialIcons, FontAwesome5 } from "@expo/vector-icons";
  
//   export default function Menu() {
//     return (
//       <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
//         {/* 🔥 GRADIENT HEADER */}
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
  
//           <Text style={styles.role}>Student</Text>
//         </LinearGradient>
  
//         {/* ===== FREQUENT ===== */}
//         <Section title="Frequently Used">
//           <Grid>
//             <Card icon={<FontAwesome5 name="id-card" size={24} color="#ff7f50" />} title="Grade Card" />
//             <Card icon={<MaterialIcons name="payments" size={24} color="#3498db" />} title="Fee Payment History" />
//             <Card icon={<MaterialIcons name="assignment" size={24} color="#2ecc71" />} title="Attendance" />
//             <Card icon={<MaterialIcons name="folder" size={24} color="#2980b9" />} title="Apply Duty/Medical Leave" />
//           </Grid>
//         </Section>
  
//         {/* ===== ACADEMICS ===== */}
//         <Section title="Academics">
//           <Grid>
//             <Card icon={<MaterialIcons name="calendar-month" size={24} color="#e84393" />} title="Time Table" />
//             <Card icon={<MaterialIcons name="account-tree" size={24} color="#0984e3" />} title="Attendance Subjectwise" />
//             <Card icon={<MaterialIcons name="folder" size={24} color="#f39c12" />} title="Subjects" />
//           </Grid>
//         </Section>
  
//         {/* ===== EXAM ===== */}
//         <Section title="Examination">
//           <Grid>
//             <Card icon={<FontAwesome5 name="id-card" size={24} color="#ff7f50" />} title="Grade Card" />
//           </Grid>
//         </Section>
  
//         {/* ===== FEES ===== */}
//         <Section title="Fees">
//           <Grid>
//             <Card icon={<MaterialIcons name="payments" size={24} color="#3498db" />} title="Fee Payment History" />
//             <FeeCard title="Fee for JanJun2026" />
//             <FeeCard title="Fee for JanJun2023" />
//           </Grid>
  
//           {/* stacked */}
//           <View style={styles.stack}>
//             <FeeCard title="Fee for Jul-Dec2023" />
//             <FeeCard title="Fee for JanJun2024" />
//             <FeeCard title="Fee for Jul-Dec2024" />
//             <FeeCard title="Fee for JanJun2025" />
//             <FeeCard title="Fee for Jul-Dec2025" />
//           </View>
//         </Section>
  
//         {/* ===== LEAVE ===== */}
//         <Section title="Leave">
//           <Grid>
//             <Card icon={<MaterialIcons name="folder" size={24} color="#2980b9" />} title="Apply Duty/Medical Leave" />
//             <Card icon={<MaterialIcons name="folder-copy" size={24} color="#2980b9" />} title="Apply Gatepass" />
//             <Card icon={<MaterialIcons name="send" size={24} color="#e74c3c" />} title="View Details Gatepass" />
//           </Grid>
//         </Section>
  
//         {/* ===== GREETINGS ===== */}
//         <Section title="Greetings">
//           <Grid>
//             <Card icon={<MaterialIcons name="chat" size={24} color="#f39c12" />} title="Greetings" />
//           </Grid>
//         </Section>
  
//       </ScrollView>
//     );
//   }
  
//   /* ===== SECTION ===== */
//   function Section({ title, children }: any) {
//     return (
//       <View>
//         <Text style={styles.sectionTitle}>{title}</Text>
//         {children}
//       </View>
//     );
//   }
  
//   /* ===== GRID ===== */
//   function Grid({ children }: any) {
//     return <View style={styles.grid}>{children}</View>;
//   }
  
//   /* ===== CARD WITH ANIMATION ===== */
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
//           <Text style={styles.text}>{title}</Text>
//         </Animated.View>
//       </Pressable>
//     );
//   }
  
//   /* ===== FEE CARD ===== */
//   function FeeCard({ title }: any) {
//     return (
//       <View style={styles.card}>
//         <View style={styles.circle}>
//           <MaterialIcons name="bar-chart" size={20} color="#fff" />
//         </View>
//         <Text style={styles.text}>{title}</Text>
//       </View>
//     );
//   }
  
//   /* ===== STYLES ===== */
//   const styles = StyleSheet.create({
//     container: {
//       flex: 1,
//       backgroundColor: "#f5f6fa",
//     },
  
//     header: {
//       paddingVertical: 45,
//       alignItems: "center",
//       borderBottomLeftRadius: 25,
//       borderBottomRightRadius: 25,
//     },
  
//     avatar: {
//       width: 100,
//       height: 100,
//       borderRadius: 15,
//       borderWidth: 3,
//       borderColor: "#fff",
//       marginBottom: 12,
//     },
  
//     name: {
//       color: "#fff",
//       fontSize: 22,
//       fontWeight: "bold",
//     },
  
//     roll: {
//       color: "#dfe6e9",
//       marginTop: 5,
//     },
  
//     role: {
//       color: "#fff",
//       marginTop: 6,
//     },
  
//     sectionTitle: {
//       fontSize: 18,
//       fontWeight: "600",
//       marginHorizontal: 20,
//       marginTop: 25,
//       marginBottom: 10,
//     },
  
//     grid: {
//       flexDirection: "row",
//       flexWrap: "wrap",
//       justifyContent: "space-between",
//       paddingHorizontal: 15,
//     },
  
//     card: {
//       width: "30%",
//       backgroundColor: "#fff",
//       padding: 15,
//       borderRadius: 15,
//       alignItems: "center",
//       marginBottom: 15,
//       elevation: 4,
//     },
  
//     text: {
//       fontSize: 12,
//       textAlign: "center",
//       marginTop: 8,
//     },
  
//     circle: {
//       width: 40,
//       height: 40,
//       borderRadius: 20,
//       backgroundColor: "#f5c542",
//       justifyContent: "center",
//       alignItems: "center",
//     },
  
//     stack: {
//       paddingHorizontal: 15,
//     },
//   });

// 1
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
  
  export default function Menu() {
    return (
      <ScrollView style={styles.container}>
  
        {/* HEADER */}
        <View style={styles.header}>
          <Image
            source={require("../../assets/images/dilpreet.jpg")}
            style={styles.avatar}
          />
          <Text style={styles.name}>DILPREET SINGH</Text>
          <Text style={styles.roll}>
            Roll No: 2210990386, 2022-BE-CSE-8 SEM 8 SEM
          </Text>
          <Text style={styles.role}>Student</Text>
        </View>
  
        {/* ===== FREQUENTLY USED ===== */}
        <Text style={styles.sectionTitle}>Frequently Used</Text>
        <View style={styles.grid3}>
          {card("Grade Card")}
          {card("Fee Payment History")}
          {card("Attendance")}
          {card("Apply Duty/Medical Leave")}
        </View>
  
        {/* ===== ACADEMICS ===== */}
        <Text style={styles.sectionTitle}>Academics</Text>
        <View style={styles.grid3}>
          {card("Time Table")}
          {card("Attendance Subjectwise")}
          {card("Subjects")}
        </View>
  
        {/* ===== EXAMINATION ===== */}
        <Text style={styles.sectionTitle}>Examination</Text>
        <View style={styles.grid3}>
          {card("Grade Card")}
        </View>
  
        {/* ===== FEES ===== */}
        <Text style={styles.sectionTitle}>Fees</Text>
  
        <View style={styles.grid3}>
          {card("Fee Payment History")}
          {feeCard("Fee for JanJun2026")}
          {feeCard("Fee for JanJun2023")}
        </View>
  
        {/* stacked fee cards like screenshot */}
        <View style={styles.singleColumn}>
          {feeCard("Fee for Jul-Dec2023")}
          {feeCard("Fee for JanJun2024")}
          {feeCard("Fee for Jul-Dec2024")}
          {feeCard("Fee for JanJun2025")}
          {feeCard("Fee for Jul-Dec2025")}
        </View>
  
        {/* ===== LEAVE ===== */}
        <Text style={styles.sectionTitle}>Leave</Text>
        <View style={styles.grid3}>
          {card("Apply Duty/Medical Leave")}
          {card("Apply Gatepass")}
          {card("View Details Gatepass")}
        </View>
  
        {/* ===== GREETINGS ===== */}
        <Text style={styles.sectionTitle}>Greetings</Text>
        <View style={styles.grid3}>
          {card("Greetings")}
        </View>
  
      </ScrollView>
    );
  }
  
  /* ===== CARD ===== */
  function card(title: string) {
    return (
      <View style={styles.card3}>
        <View style={styles.icon} />
        <Text style={styles.text}>{title}</Text>
      </View>
    );
  }
  
  /* ===== FEE CARD ===== */
  function feeCard(title: string) {
    return (
      <View style={styles.feeCard}>
        <View style={styles.circleIcon} />
        <Text style={styles.text}>{title}</Text>
      </View>
    );
  }
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#f5f5f5",
    },
  
    /* HEADER */
    header: {
      backgroundColor: "#4a6cf7",
      paddingVertical: 40,
      alignItems: "center",
      borderBottomLeftRadius: 20,
      borderBottomRightRadius: 20,
    },
  
    avatar: {
      width: 100,
      height: 100,
      borderRadius: 15,
      borderWidth: 3,
      borderColor: "#fff",
      marginBottom: 15,
    },
  
    name: {
      color: "#fff",
      fontSize: 22,
      fontWeight: "bold",
    },
  
    roll: {
      color: "#e0e0e0",
      marginTop: 5,
      textAlign: "center",
    },
  
    role: {
      color: "#fff",
      marginTop: 8,
      fontSize: 16,
    },
  
    sectionTitle: {
      fontSize: 18,
      fontWeight: "bold",
      margin: 20,
    },
  
    /* ===== 3 COLUMN GRID ===== */
    grid3: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
      paddingHorizontal: 15,
    },
  
    card3: {
      width: "30%",   // 🔥 THIS MAKES 3 IN ONE ROW
      backgroundColor: "#fff",
      padding: 15,
      marginBottom: 15,
      borderRadius: 15,
      alignItems: "center",
  
      elevation: 4,
    },
  
    icon: {
      width: 45,
      height: 45,
      backgroundColor: "#eee",
      borderRadius: 10,
      marginBottom: 8,
    },
  
    text: {
      fontSize: 12,
      textAlign: "center",
    },
  
    /* ===== FEE STYLE ===== */
    feeCard: {
      width: "30%",
      backgroundColor: "#fff",
      padding: 15,
      marginBottom: 15,
      borderRadius: 15,
      alignItems: "center",
      elevation: 4,
    },
  
    circleIcon: {
      width: 45,
      height: 45,
      backgroundColor: "#f5c542",
      borderRadius: 25,
      marginBottom: 8,
    },
  
    /* stacked fees */
    singleColumn: {
      paddingHorizontal: 15,
    },
  });