import MaterialIcons from "@react-native-vector-icons/material-icons";
import axios from "axios";
import { useEffect, useState } from "react";
import {
    Alert,
    FlatList,
    Image,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

type Book = {
  id: string;
  name: string;
  email: string;
  cover: string;
  createdAt: string;
  price_of_book: string;
  onEdit: () => void;
  onDelete: () => void;
};

const BOOKS_ENDPOINT = "https://6b32ad0800e8d9460310e768.mockapi.io/books";

function ListOfBooks() {
  const [bookList, setBookList] = useState<Book[]>([]);

  const getBooks = async () => {
    try {
      const response = await axios.get<Book[]>(BOOKS_ENDPOINT);
      setBookList(response.data);
    } catch (error) {
      Alert.alert("There an error", "Please check your data ");
    }
  };

  useEffect(() => {
    getBooks();
  }, [getBooks]);

  // Full-screen states only before the first successful load

  return (
    <SafeAreaProvider>
      <FlatList
        data={bookList}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.message}>No books yet.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.cover }} style={styles.cover} />
            <View style={styles.info}>
              <Text style={styles.title} numberOfLines={1}>
                {item.name}
              </Text>
              <Text style={styles.author} numberOfLines={1}>
                {item.email}
              </Text>
              <Text style={styles.price}>{item.price_of_book} EGP</Text>
            </View>
            <View style={styles.actions}>
              <Pressable
                onPress={() => {}}
                hitSlop={4}
                accessibilityRole="button"
                accessibilityLabel={`Delete ${item.name}`}
                style={({ pressed }) => [
                  styles.actionButton,
                  pressed && styles.pressed,
                ]}
              >
                <MaterialIcons
                  name="delete-outline"
                  size={20}
                  color={colors.danger}
                />
              </Pressable>

              <Pressable
                onPress={() => {}}
                hitSlop={4}
                accessibilityRole="button"
                accessibilityLabel={`Edit ${item.name}`}
                style={({ pressed }) => [
                  styles.actionButton,
                  pressed && styles.pressed,
                ]}
              >
                <MaterialIcons
                  name="drive-file-rename-outline"
                  size={20}
                  color={colors.primary}
                />
              </Pressable>
            </View>
          </View>
        )}
      />
    </SafeAreaProvider>
  );
}

export default ListOfBooks;

// Must be declared before StyleSheet.create, which reads it immediately
const colors = {
  surface: "#FFFFFF",
  title: "#111827",
  muted: "#8A8F98",
  primary: "#1E4E9D",
  danger: "#D32F2F",
  buttonBackground: "#F1F3F6",
  imagePlaceholder: "#E5E7EB",
};

const styles = StyleSheet.create({
  message: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    fontSize: 30,
    fontWeight: "bold",
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 12,
    backgroundColor: colors.surface,
    // iOS shadow
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    // Android shadow
    elevation: 3,
  },
  cover: {
    width: 84,
    height: 84,
    borderRadius: 8,
    backgroundColor: colors.imagePlaceholder,
  },
  info: {
    flex: 1,
    marginHorizontal: 12,
    gap: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.title,
  },
  author: {
    fontSize: 13,
    color: colors.muted,
  },
  price: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.primary,
  },
  actions: {
    flexDirection: "row",
    gap: 10,
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.buttonBackground,
  },
  pressed: {
    opacity: 0.6,
  },
});
