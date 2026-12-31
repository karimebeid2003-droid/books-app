import MaterialIcons from "@react-native-vector-icons/material-icons";
import axios from "axios";
import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Image,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { statusBarStyleFor } from "@/utils/statusBarStyle";

// Exactly what the mockAPI endpoint sends: every field is a string.
type BookDto = {
  id: string;
  name: string;
  email: string;
  cover: string;
  price_of_book: string;
  createdAt: string;
};

// What this screen renders.
type Book = {
  id: string;
  title: string;
  author: string;
  cover: string;
  price: number;
};

const toBook = (dto: BookDto): Book => ({
  id: dto.id,
  title: dto.name,
  author: dto.email,
  cover: dto.cover,
  price: Number(dto.price_of_book),
});

const BOOKS_ENDPOINT = "https://6b32ad0800e8d9460310e768.mockapi.io/books";

function ListOfBooks() {
  const insets = useSafeAreaInsets();
  const [bookList, setBookList] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // useCallback keeps the same function between renders, so the effect below
  // runs once instead of on every render.
  const getBooks = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await axios.get<BookDto[]>(BOOKS_ENDPOINT);
      setBookList(response.data.map(toBook));
    } catch {
      setError("Could not load the books. Check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    getBooks();
  }, [getBooks]);

  return (
    <View
      style={[
        styles.screen,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
    >
      <StatusBar style={statusBarStyleFor(colors.screenBackground)} />
      {isLoading ? (
        <View style={styles.state}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : error ? (
        <View style={styles.state}>
          <Text style={styles.errorText}>{error}</Text>
          <Pressable
            onPress={getBooks}
            accessibilityRole="button"
            accessibilityLabel="Try again"
            style={({ pressed }) => [
              styles.retryButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.retryLabel}>Try again</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={bookList}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={
            <Text style={styles.message}>No books yet.</Text>
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={{ uri: item.cover }} style={styles.cover} />
              <View style={styles.info}>
                <Text style={styles.title} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text style={styles.author} numberOfLines={1}>
                  {item.author}
                </Text>
                <Text style={styles.price}>{item.price.toFixed(2)} EGP</Text>
              </View>
              <View style={styles.actions}>
                <Pressable
                  onPress={() => {}}
                  hitSlop={4}
                  accessibilityRole="button"
                  accessibilityLabel={`Delete ${item.title}`}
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
                  accessibilityLabel={`Edit ${item.title}`}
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
      )}
    </View>
  );
}

export default ListOfBooks;

// Must be declared before StyleSheet.create, which reads it immediately
const colors = {
  screenBackground: "#FFFFFF",
  surface: "#FFFFFF",
  title: "#111827",
  muted: "#8A8F98",
  primary: "#1E4E9D",
  danger: "#D32F2F",
  buttonBackground: "#F1F3F6",
  imagePlaceholder: "#E5E7EB",
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.screenBackground,
  },
  message: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    fontSize: 30,
    fontWeight: "bold",
  },
  state: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    paddingHorizontal: 32,
  },
  errorText: {
    fontSize: 16,
    color: colors.title,
    textAlign: "center",
  },
  retryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: colors.buttonBackground,
  },
  retryLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.primary,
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
