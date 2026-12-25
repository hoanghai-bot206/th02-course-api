
import React from "react";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

const CourseCard = ({ item, onViewDetail }) => {
  if (!item) {
    return null;
  }

  return (
    <View style={styles.card}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.icon}>📚</Text>

        <View style={styles.info}>
          <Text style={styles.category}>
            HỌC LIỆU #{item.id}
          </Text>

          <Text style={styles.user}>
            Người đăng: User {item.userId}
          </Text>
        </View>

        <Text style={styles.headerArrow}>›</Text>
      </View>

      {/* TIÊU ĐỀ */}
      <Text style={styles.title}>
        {item.title}
      </Text>

      {/* NỘI DUNG */}
      <Text
        style={styles.description}
        numberOfLines={3}
      >
        {item.body}
      </Text>

      {/* NÚT XEM CHI TIẾT */}
      <TouchableOpacity
        style={styles.footer}
        activeOpacity={0.7}
        onPress={() => {
          if (onViewDetail) {
            onViewDetail(item);
          }
        }}
      >
        <Text style={styles.footerText}>
          Xem chi tiết học liệu
        </Text>

        <Text style={styles.arrow}>
          →
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default CourseCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E5EAF1",
    elevation: 2,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },

  icon: {
    fontSize: 30,
    backgroundColor: "#EAF2FF",
    padding: 8,
    borderRadius: 12,
  },

  info: {
    marginLeft: 12,
    flex: 1,
  },

  category: {
    color: "#2563EB",
    fontSize: 12,
    fontWeight: "bold",
  },

  user: {
    color: "#7B8494",
    fontSize: 12,
    marginTop: 5,
  },

  headerArrow: {
    fontSize: 25,
    color: "#98A2B3",
  },

  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#172B4D",
    marginBottom: 8,
    lineHeight: 23,
  },

  description: {
    fontSize: 14,
    color: "#667085",
    lineHeight: 21,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#EEF0F4",
    marginTop: 14,
    paddingTop: 12,
  },

  footerText: {
    color: "#2563EB",
    fontSize: 13,
    fontWeight: "bold",
  },

  arrow: {
    color: "#2563EB",
    fontSize: 18,
  },
});
