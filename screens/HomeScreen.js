import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  FlatList
} from "react-native";
import CourseCard from "../components/CourseCard";
import { courses } from "../data/courses";

export default function HomeScreen({ navigation, route }) {
  const selectedCategory = route.params?.category;

  const filteredCourses = selectedCategory
    ? courses.filter(
        (course) => course.category === selectedCategory
      )
    : courses;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>
        {selectedCategory || "Learn Essential career and life skills"}
      </Text>
      <Text style={styles.description}>Udemy helps you build in-demand skills fast and advance your career in a changing job market.</Text>

      <FlatList
        data={filteredCourses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CourseCard
            course={item}
            onPress={() =>
              navigation.navigate("Details", { course: item })
            }
          />
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginBottom: 0,
    backgroundColor: "#fff"
  },
  heading: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 12,
    color: "#a810b9"
  },
  description: {
    fontSize: 16,
    color: "#555",
    marginBottom: 20
  }
});
