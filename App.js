
import React, {
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
} from "react";

import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Keyboard,
  Alert,
} from "react-native";

import NetInfo from "@react-native-community/netinfo";

import { fetchCourses } from "./src/api/coursesApi";
import CourseCard from "./src/components/CourseCard";

export default function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Trạng thái Internet
  const [isConnected, setIsConnected] = useState(null);
  const [networkChecked, setNetworkChecked] = useState(false);

  // Lưu trạng thái Internet trước đó
  const previousConnection = useRef(null);

  // Ngăn gọi API nhiều lần đồng thời
  const requestInProgress = useRef(false);

  // =====================================
  // 1. THEO DÕI KẾT NỐI INTERNET
  // =====================================

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      const connected =
        state.isConnected === true &&
        state.isInternetReachable !== false;

      setIsConnected(connected);
      setNetworkChecked(true);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  // =====================================
  // 2. GỌI API LẤY DANH SÁCH HỌC LIỆU
  // =====================================

  const loadCourses = useCallback(async () => {
    if (requestInProgress.current) {
      return;
    }

    const network = await NetInfo.fetch();

    const connected =
      network.isConnected === true &&
      network.isInternetReachable !== false;

    setIsConnected(connected);
    setNetworkChecked(true);

    if (!connected) {
      setError(
        "Không có kết nối Internet. Vui lòng bật Wi-Fi hoặc 4G."
      );

      setLoading(false);
      return;
    }

    requestInProgress.current = true;

    setLoading(true);
    setError("");

    try {
      const data = await fetchCourses();

      setCourses(data);
    } catch (err) {
      console.log("API ERROR:", err);

      setError(
        "Không thể tải dữ liệu. Vui lòng kiểm tra Internet và thử lại."
      );
    } finally {
      setLoading(false);
      requestInProgress.current = false;
    }
  }, []);

  // =====================================
  // 3. TỰ ĐỘNG TẢI API KHI MỞ ỨNG DỤNG
  // =====================================

  useEffect(() => {
    if (!networkChecked) {
      return;
    }

    if (isConnected) {
      loadCourses();
    } else {
      setLoading(false);
      setError(
        "Không có kết nối Internet. Vui lòng bật Wi-Fi hoặc 4G."
      );
    }
  }, [networkChecked, isConnected, loadCourses]);

  // =====================================
  // 4. THÔNG BÁO KHI INTERNET THAY ĐỔI
  // =====================================

  useEffect(() => {
    if (!networkChecked) {
      return;
    }

    // Lần đầu xác định trạng thái: không hiện thông báo
    if (previousConnection.current === null) {
      previousConnection.current = isConnected;
      return;
    }

    // Không thay đổi trạng thái thì không thông báo
    if (previousConnection.current === isConnected) {
      return;
    }

    previousConnection.current = isConnected;

    if (!isConnected) {
      Alert.alert(
        "Mất kết nối Internet",
        "Bạn đã ngắt kết nối Internet. Vui lòng bật Wi-Fi hoặc dữ liệu di động để tiếp tục.",
        [{ text: "Đã hiểu" }]
      );
    } else {
      Alert.alert(
        "Đã kết nối Internet",
        "Kết nối Internet đã được khôi phục. Ứng dụng sẽ tải lại học liệu.",
        [{ text: "Tiếp tục" }]
      );
    }
  }, [isConnected, networkChecked]);

  // =====================================
  // 5. TÌM KIẾM HỌC LIỆU
  // =====================================

  const filteredCourses = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) {
      return courses;
    }

    return courses.filter((item) => {
      const title = item.title?.toLowerCase() || "";
      const body = item.body?.toLowerCase() || "";
      const id = String(item.id);

      return (
        title.includes(keyword) ||
        body.includes(keyword) ||
        id.includes(keyword)
      );
    });
  }, [courses, search]);

  // =====================================
  // 6. XEM CHI TIẾT HỌC LIỆU
  // =====================================

  const handleViewDetail = (item) => {
    Alert.alert(
      `Học liệu #${item.id}`,
      `Tiêu đề:\n${item.title}\n\nNội dung:\n${item.body}\n\nNgười đăng: User ${item.userId}`,
      [{ text: "Đóng" }]
    );
  };

  // =====================================
  // 7. HIỂN THỊ LOADING
  // =====================================

  const renderLoading = () => {
    return (
      <View style={styles.center}>
        <ActivityIndicator
          size="large"
          color="#2563EB"
        />

        <Text style={styles.loadingText}>
          Đang tải danh sách học liệu...
        </Text>
      </View>
    );
  };

  // =====================================
  // 8. HIỂN THỊ LỖI
  // =====================================

  const renderError = () => {
    return (
      <View style={styles.center}>
        <Text style={styles.errorIcon}>⚠️</Text>

        <Text style={styles.errorTitle}>
          Không thể tải dữ liệu
        </Text>

        <Text style={styles.errorText}>
          {error}
        </Text>

        <TouchableOpacity
          style={styles.retryButton}
          onPress={loadCourses}
        >
          <Text style={styles.retryText}>
            Thử lại
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  // =====================================
  // 9. KHÔNG CÓ KẾT QUẢ TÌM KIẾM
  // =====================================

  const renderEmpty = () => {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyIcon}>🔍</Text>

        <Text style={styles.emptyTitle}>
          Không tìm thấy học liệu
        </Text>

        <Text style={styles.emptyText}>
          Hãy thử tìm kiếm bằng từ khóa khác.
        </Text>
      </View>
    );
  };

  // =====================================
  // 10. HIỂN THỊ TỪNG HỌC LIỆU
  // =====================================

  const renderItem = ({ item }) => {
    return (
      <CourseCard
        item={item}
        onViewDetail={handleViewDetail}
      />
    );
  };

  // =====================================
  // 11. GIAO DIỆN CHÍNH
  // =====================================

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        backgroundColor="#14243A"
        barStyle="light-content"
      />

      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.headerInfo}>
          <Text style={styles.headerSmall}>
            XIN CHÀO BẠN
          </Text>

          <Text style={styles.headerTitle}>
            Kho học liệu
          </Text>

          <Text style={styles.headerSubtitle}>
            Khám phá và tìm kiếm nội dung học tập
          </Text>
        </View>

        <View style={styles.headerIcon}>
          <Text style={styles.headerIconText}>
            📚
          </Text>
        </View>
      </View>

      {/* NỘI DUNG */}
      <View style={styles.content}>

        {/* TRẠNG THÁI INTERNET */}
        {networkChecked && (
          <View
            style={[
              styles.networkBanner,
              isConnected
                ? styles.networkOnline
                : styles.networkOffline,
            ]}
          >
            <Text style={styles.networkIcon}>
              {isConnected ? "🟢" : "🔴"}
            </Text>

            <Text
              style={[
                styles.networkText,
                !isConnected && styles.networkTextOffline,
              ]}
            >
              {isConnected
                ? "Đang kết nối Internet"
                : "Không có kết nối Internet"}
            </Text>
          </View>
        )}

        {/* TÌM KIẾM */}
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>
            🔍
          </Text>

          <TextInput
            style={styles.searchInput}
            placeholder="Tìm kiếm học liệu..."
            placeholderTextColor="#98A2B3"
            value={search}
            onChangeText={setSearch}
            returnKeyType="search"
            onSubmitEditing={Keyboard.dismiss}
          />

          {search.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearch("")}
            >
              <Text style={styles.clearText}>
                ✕
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* TIÊU ĐỀ DANH SÁCH */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>
              Danh sách học liệu
            </Text>

            <Text style={styles.sectionSubtitle}>
              {loading
                ? "Đang cập nhật dữ liệu..."
                : `${filteredCourses.length} học liệu được tìm thấy`}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.refreshButton}
            onPress={loadCourses}
            disabled={loading}
          >
            <Text style={styles.refreshText}>
              ↻ Làm mới
            </Text>
          </TouchableOpacity>
        </View>

        {/* DANH SÁCH HỌC LIỆU */}
        {!networkChecked ? (
          renderLoading()
        ) : loading && courses.length === 0 ? (
          renderLoading()
        ) : error && courses.length === 0 ? (
          renderError()
        ) : (
          <FlatList
            data={filteredCourses}
            keyExtractor={(item) => String(item.id)}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={renderEmpty}
            refreshing={loading}
            onRefresh={loadCourses}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

// =====================================
// 12. STYLES
// =====================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F5F9",
  },

  header: {
    backgroundColor: "#14243A",
    paddingHorizontal: 22,
    paddingTop: 25,
    paddingBottom: 28,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
  },

  headerInfo: {
    flex: 1,
  },

  headerSmall: {
    color: "#F58220",
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 1,
    marginBottom: 7,
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 6,
  },

  headerSubtitle: {
    color: "#CBD5E1",
    fontSize: 12,
  },

  headerIcon: {
    width: 55,
    height: 55,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },

  headerIconText: {
    fontSize: 29,
  },

  content: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 16,
  },

  networkBanner: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderRadius: 9,
    marginBottom: 15,
  },

  networkOnline: {
    backgroundColor: "#E7F8ED",
  },

  networkOffline: {
    backgroundColor: "#FDECEC",
  },

  networkIcon: {
    fontSize: 12,
    marginRight: 8,
  },

  networkText: {
    fontSize: 12,
    color: "#168044",
    fontWeight: "600",
  },

  networkTextOffline: {
    color: "#D92D20",
  },

  searchBox: {
    height: 50,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#E5EAF1",
    marginBottom: 22,
  },

  searchIcon: {
    fontSize: 17,
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#172B4D",
    height: "100%",
  },

  clearText: {
    fontSize: 17,
    color: "#98A2B3",
    padding: 5,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#172B4D",
  },

  sectionSubtitle: {
    fontSize: 12,
    color: "#7B8494",
    marginTop: 5,
  },

  refreshButton: {
    backgroundColor: "#EAF2FF",
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 9,
  },

  refreshText: {
    color: "#2563EB",
    fontSize: 12,
    fontWeight: "bold",
  },

  listContent: {
    paddingBottom: 25,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25,
  },

  loadingText: {
    marginTop: 14,
    color: "#667085",
    fontSize: 14,
  },

  errorIcon: {
    fontSize: 42,
    marginBottom: 12,
  },

  errorTitle: {
    color: "#172B4D",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },

  errorText: {
    color: "#667085",
    fontSize: 13,
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 20,
  },

  retryButton: {
    backgroundColor: "#2563EB",
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 10,
  },

  retryText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },

  empty: {
    alignItems: "center",
    paddingTop: 55,
    paddingHorizontal: 20,
  },

  emptyIcon: {
    fontSize: 40,
    marginBottom: 12,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#172B4D",
    marginBottom: 7,
  },

  emptyText: {
    fontSize: 13,
    color: "#7B8494",
    textAlign: "center",
  },
});
