import { useRef } from "react";
import {
  Animated,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function ProductCard({ product, onAddToCart, numColumns }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    // 缩放动画
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.85,
        duration: 80,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();

    if (onAddToCart) onAddToCart();
  };

  return (
    <View
      style={[
        styles.card,
        numColumns === 2 ? styles.cardGrid : styles.cardList,
      ]}
    >
      <Image source={{ uri: product.image }} style={styles.image} />
      <Text style={styles.title} numberOfLines={2}>
        {product.title}
      </Text>
      <Text style={styles.price}>¥{product.price.toFixed(2)}</Text>
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <TouchableOpacity style={styles.addButton} onPress={handlePress}>
          <Text style={styles.addButtonText}>加入购物车</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    margin: 6,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    alignItems: "center",
    // 关键：不设固定宽度，让 flex 自动分配
    flex: 1, // 让卡片在父容器中弹性伸缩
    minWidth: 0, // 防止 flex 子元素超出
  },
  cardGrid: {
    // 双列模式下不要额外设置宽度，用 flex 控制
  },
  cardList: {
    // 单列模式下也要弹性占满
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  image: {
    width: 120,
    height: 120,
    // 增加最大宽度，避免在小屏幕上超出
    maxWidth: "100%",
    resizeMode: "contain",
    marginBottom: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 4,
    // 限制标题宽度，防止长文本撑开卡片
    maxWidth: "100%",
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#e53935",
    marginBottom: 8,
  },
  addButton: {
    backgroundColor: "#ff9800",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    // 可选：限制按钮最大宽度
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 13,
  },
});
