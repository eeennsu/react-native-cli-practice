import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route }: Props) {
  const { uri, title } = route.params;

  return (
    <View style={styles.container}>
      <Animated.Image
        source={{ uri }}
        style={styles.hero}
        entering={FadeIn.duration(400)}
      />
      <Animated.Text
        style={styles.title}
        entering={FadeInDown.delay(150).duration(400)}
      >
        {title}
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  hero: { width: '100%', height: 320 },
  title: { padding: 20, fontSize: 28, fontWeight: '700' },
});
