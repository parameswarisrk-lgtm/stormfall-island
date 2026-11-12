import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';
import gameHtml from './game/gameHtml';

// The whole game (3D engine included) is packed into one HTML string,
// so it runs offline inside the WebView on both Android and iOS.
export default function App() {
  return (
    <View style={styles.root}>
      <StatusBar hidden />
      <WebView
        style={styles.web}
        originWhitelist={['*']}
        source={{ html: gameHtml, baseUrl: 'https://localhost/' }}
        javaScriptEnabled
        domStorageEnabled
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        scrollEnabled={false}
        bounces={false}
        overScrollMode="never"
        setBuiltInZoomControls={false}
        textZoom={100}
        androidLayerType="hardware"
        contentInsetAdjustmentBehavior="never"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0c1519' },
  web: { flex: 1, backgroundColor: '#0c1519' },
});
