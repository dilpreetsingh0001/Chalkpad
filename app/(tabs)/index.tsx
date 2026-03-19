import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { useState } from "react";
import { MaterialIcons } from "@expo/vector-icons";

/* ===== DATA (MULTI-DATE LIKE YOUR SCREENSHOT) ===== */
const data = [
  {
    date: "Mar 19, Thursday",
    items: [
      {
        title: "REGULAR RESULT OF BE EE AND EE MINOR CSE BATCH 2025",
        desc:
          "The Regular result(s) of the following programs have been declared;1. BE EE BATCH 2025 1ST SEM DECEMBER 2025  2. BE EE MINOR CSE BATCH 2025...",
      },
      {
        title: "REGULAR RESULT OF BE AE BATCH 2022, 2024 AND 2025",
        desc:
          "The Regular result(s) of the following programs have been declared;1. BE AE BATCH 2022 7TH SEM DECEMBER 2025 2. BE AE BATCH 2024 3RD SEM...",
      },
      {
        title: "REGULAR RESULT OF BE AI & FT BATCH 2024 3RD SEM",
        desc:
          "The Regular result(s) of the following programs have been declared;1. BE CSE AI & FT BATCH 2024 3RD SEMESTER DECEMBER 2025",
      },
    ],
  },
  {
    date: "Mar 16, Monday",
    items: [
      {
        title: "REGULAR RESULT OF BE CSE AI & ML BATCH 2024 3RD SEM",
        desc:
          "The Regular result(s) of the following programs have been declared;1. BE CSE-AI & ML BATCH 2024 3RD SEMESTER DECEMBER 2025",
      },
      {
        title: "RE-APPEAR RESULT OF BE CSE AI BATCH 2022",
        desc:
          "The Re-appear result(s) of the following programs have been declared;1. BE CSE-AI BATCH 2022 1ST, 3RD, 5TH AND 6TH SEM DECEMBER 2025",
      },
      {
        title:
          "Datesheet for BE (CSE,AI,AIML,AIFT) Reappear Examinations, March 2026.",
        desc:
          "Datesheet for BE (CSE,AI,AIML,AIFT) Reappear Examinations, March 2026.",
      },
    ],
  },
];

/* ===== MAIN ===== */
export default function Timeline() {
  const [loading, setLoading] = useState<number | null>(null);

  const handlePress = (id: number) => {
    setLoading(id);
    setTimeout(() => setLoading(null), 2000);
  };

  let counter = 0;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* HEADER */}
      <Text style={styles.header}>
        DILPREET SINGH(2022-BE-CSE-8 SEM-8 SEM)
      </Text>

      {/* LOOP DATE SECTIONS */}
      {data.map((section, sectionIndex) => (
        <View key={sectionIndex}>

          {/* DATE DIVIDER */}
          <View style={styles.dateRow}>
            <View style={styles.line} />
            <MaterialIcons name="calendar-month" size={18} color="#3498db" />
            <Text style={styles.dateText}>{section.date}</Text>
            <View style={styles.line} />
          </View>

          {/* CARDS */}
          {section.items.map((item, index) => {
            const id = counter++;
            return (
              <Pressable key={id} onPress={() => handlePress(id)}>
                <View style={styles.card}>

                  {/* TAG */}
                  <View style={styles.tag}>
                    <Text style={styles.tagText}>Circular</Text>
                  </View>

                  {/* TITLE */}
                  <Text style={styles.title}>{item.title}</Text>

                  {/* DESC */}
                  <Text style={styles.desc}>{item.desc}</Text>

                  {/* LINK / LOADER */}
                  {loading === id ? (
                    <ActivityIndicator
                      size="small"
                      color="#3498db"
                      style={{ marginTop: 12 }}
                    />
                  ) : (
                    <Text style={styles.link}>View Details</Text>
                  )}

                </View>
              </Pressable>
            );
          })}
        </View>
      ))}
    </ScrollView>
  );
}

/* ===== STYLES (PIXEL PERFECT) ===== */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f5f7",
    paddingHorizontal: 12,
  },

  header: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 10,
    marginBottom: 10,
  },

  /* DATE */
  dateRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 12,
  },

  line: {
    flex: 1,
    height: 1,
    borderStyle: "dashed",
    borderWidth: 0.6,
    borderColor: "#bbb",
  },

  dateText: {
    marginHorizontal: 8,
    fontSize: 14,
    fontWeight: "500",
    color: "#555",
  },

  /* CARD */
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#dcdde1",

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },

  /* TAG */
  tag: {
    backgroundColor: "#f5a623",
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },

  tagText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },

  /* TEXT */
  title: {
    marginTop: 10,
    fontSize: 15,
    fontWeight: "700",
    color: "#333",
  },

  desc: {
    marginTop: 6,
    fontSize: 13,
    color: "#555",
    lineHeight: 18,
  },

  link: {
    marginTop: 10,
    fontSize: 14,
    color: "#3498db",
    fontWeight: "500",
  },
});