import { View, ActivityIndicator } from "react-native";
import { Video } from "expo-av";
import { useRef, useState } from "react";

export default function VideoScreen({ route }) {
  const videoRef = useRef(null);
  const [loading, setLoading] = useState(true);

  return (
    <View style={{ flex: 1, backgroundColor: "#000" }}>
      {loading && <ActivityIndicator size="large" color="#fff" />}

      <Video
        ref={videoRef}
        source={{ uri: route.params.video }}
        useNativeControls
        resizeMode="contain"
        style={{ flex: 1 }}
        shouldPlay
        onLoad={() => setLoading(false)}
        onError={(e) => console.log("Video error:", e)}
      />
    </View>
  );
}
