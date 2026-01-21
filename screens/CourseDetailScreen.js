import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function CourseDetailScreen({ route, navigation }) {
  const { course } = route.params;

  // ✅ SAFE fallback
  const lessons = course.lessons || [];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{course.title}</Text>
      <Text style={styles.instructor}>
        Instructor: {course.instructor}
      </Text>

      {lessons.length === 0 ? (
        <Text style={{ marginTop: 20, color: "#6a6f73" }}>
          No lessons available
        </Text>
      ) : (
        lessons.map((lesson) => (
          <TouchableOpacity
            key={lesson.id}
            style={styles.lesson}
            onPress={() =>
              navigation.navigate("Video", { video: lesson.video })
            }
          >
            <Text>▶ {lesson.title}</Text>
          </TouchableOpacity>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color:"#a810b9"
  },
  instructor: {
    marginVertical: 10,
    color: "#6a6f73"
  },
  lesson: {
    marginTop: 12
  }
});
