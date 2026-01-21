import "react-native-gesture-handler";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "../screens/HomeScreen";
import MyLearningScreen from "../screens/MyLearningScreen";
import CourseDetailScreen from "../screens/CourseDetailScreen";
import VideoScreen from "../screens/VideoScreen";
import { HeaderTitle } from "@react-navigation/elements";

const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

/* ---------- HOME STACK (NO CATEGORY) ---------- */
function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: " " }}
      />
      <Stack.Screen name="Details" component={CourseDetailScreen} />
      <Stack.Screen name="Video" component={VideoScreen} />
    </Stack.Navigator>
  );
}

/* ---------- CATEGORY STACK (WITH FILTER) ---------- */
function CategoryStack({ route }: any) {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Category"
        component={HomeScreen}
        initialParams={{ category: route.params?.category }}
        options={{headerTitle:" ", title: route.params?.category }}
      />
      <Stack.Screen name="Details" component={CourseDetailScreen} />
      <Stack.Screen name="Video" component={VideoScreen} />
    </Stack.Navigator>
  );
}

/* ---------- BOTTOM TABS ---------- */
function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#5624d0",
        tabBarInactiveTintColor: "#6a6f73",
        tabBarStyle: { height: 60, paddingBottom: 8 },
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          switch (route.name) {
            case "Home":
              iconName = "home";
              break;
            case "My Learning":
              iconName = "play-circle";
              break;
            default:
              iconName = "ellipse";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        }
      })}
    >
      <Tab.Screen name="Home" component={HomeStack} />
      <Tab.Screen name="My Learning" component={MyLearningScreen} />
    </Tab.Navigator>
  );
}

/* ---------- DRAWER ---------- */
export default function App() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: true,
        
        headerTitle: "LearnWithUdemy",
        drawerActiveTintColor: "#5624d0"
      }}
    >
      <Drawer.Screen
        name="Home"
        component={Tabs}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          )
        }}
      />

      <Drawer.Screen
      options={{headerShown:true }}
        name="Web Development"
        component={CategoryStack}
        initialParams={{ category: "Web Development" }}
      />

      <Drawer.Screen
        name="Mobile Development"
        component={CategoryStack}
        initialParams={{ category: "Mobile Development" }}
      />

      <Drawer.Screen
        name="Finance & Accounting"
        component={CategoryStack}
        initialParams={{ category: "Finance & Accounting" }}
      />

      <Drawer.Screen
        name="Business Analytics"
        component={CategoryStack}
        initialParams={{ category: "Business Analytics" }}
      />
    </Drawer.Navigator>
  );
}
