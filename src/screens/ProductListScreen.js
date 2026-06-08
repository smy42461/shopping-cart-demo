import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useDispatch } from "react-redux";
import ProductCard from "../components/ProductCard";
import { addToCart } from "../store/cartSlice";

const REMOTE_URL = "https://fakestoreapi.com/products?limit=6";
// 若远程不可用，可 fallback 到本地 JSON
const LOCAL_DATA = require("../assets/products.json");

export default function ProductListScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const { width } = useWindowDimensions();
  const numColumns = width > 600 ? 2 : 1;

  const fetchProducts = async () => {
    try {
      const response = await fetch(REMOTE_URL);
      if (!response.ok) throw new Error("Network error");
      const data = await response.json();
      // 统一字段名为 title, price, image, id
      const mapped = data.map((item) => ({
        id: item.id,
        title: item.title,
        price: item.price,
        image: item.image,
      }));
      setProducts(mapped);
    } catch (e) {
      console.log("远程获取失败，使用本地数据", e);
      setProducts(LOCAL_DATA);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
        <Text>加载商品中...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        key={numColumns === 2 ? "grid" : "list"}
        data={products}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onAddToCart={() => dispatch(addToCart(item))}
            numColumns={numColumns}
          />
        )}
        keyExtractor={(item) => item.id.toString()}
        numColumns={numColumns}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  listContent: {
    padding: 10,
    // 添加：确保水平方向不溢出
    paddingHorizontal: 10,
  },
});
