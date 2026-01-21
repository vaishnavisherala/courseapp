import { View, Text, Image, StyleSheet, Pressable } from "react-native";

export default function CourseCard({ course, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      {/* Left Image */}
      <Image source={course.image} style={styles.image} />

      {/* Right Content */}
      <View style={styles.content}>
        <Text numberOfLines={2} style={styles.title}>
          {course.title}
        </Text>

        <Text style={styles.instructor}>{course.instructor}</Text>

        <View style={styles.ratingRow}>
          <Text style={styles.rating}>{course.rating}</Text>
          <Text style={styles.star}> ★</Text>
          <Text style={styles.reviews}> {course.reviews}</Text>
        </View>

        <View style={styles.bottomRow}>
          <Text style={styles.price}>{course.price}</Text>

          {course.badge && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{course.badge}</Text>
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    marginBottom: 25,          // 🔑 GAP BETWEEN CARDS
    backgroundColor: "#fff"
  },
  image: {
    width: 100,
    height: 70,
    borderRadius: 6
  },
  content: {
    flex: 1,
    marginLeft: 12
  },
  title: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1c1d1f"
  },
  instructor: {
    fontSize: 12,
    color: "#6a6f73",
    marginVertical: 4
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center"
  },
  rating: {
    fontWeight: "700",
    fontSize: 13
  },
  star: {
    color: "#f4c150",
    marginHorizontal: 2
  },
  reviews: {
    fontSize: 12,
    color: "#6a6f73"
  },
  bottomRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6
  },
  price: {
    fontSize: 16,
    fontWeight: "700",
    marginRight: 10
  },
  badge: {
    backgroundColor: "#ecebff",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#5624d0"
  }
});
