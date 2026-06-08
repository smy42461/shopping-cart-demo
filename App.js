import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Text, TouchableOpacity, View } from "react-native";
import { Provider, useSelector } from "react-redux";
import CartScreen from "./src/screens/CartScreen";
import ProductListScreen from "./src/screens/ProductListScreen";
import { store } from "./src/store";

const Stack = createNativeStackNavigator();

function CartIcon({ navigation }) {
  const totalItems = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0),
  );
  return (
    <TouchableOpacity
      onPress={() => navigation.navigate("Cart")}
      style={{ marginRight: 15 }}
    >
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <Text style={{ fontSize: 18 }}>🛒</Text>
        {totalItems > 0 && (
          <View
            style={{
              position: "absolute",
              right: -10,
              top: -5,
              backgroundColor: "#ff5252",
              borderRadius: 10,
              width: 18,
              height: 18,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#fff", fontSize: 11, fontWeight: "bold" }}>
              {totalItems}
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

function MainStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Products"
        component={ProductListScreen}
        options={({ navigation }) => ({
          title: "商品列表",
          headerRight: () => <CartIcon navigation={navigation} />,
        })}
      />
      <Stack.Screen
        name="Cart"
        component={CartScreen}
        options={{ title: "购物车" }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <MainStack />
      </NavigationContainer>
    </Provider>
  );
}
