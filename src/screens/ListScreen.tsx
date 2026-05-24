import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import Animated, { FadeIn, LinearTransition } from 'react-native-reanimated';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';

const items = [
  { id: '1', title: '바다', uri: 'https://picsum.photos/id/1015/600/400' },
  { id: '2', title: '숲', uri: 'https://picsum.photos/id/1018/600/400' },
  { id: '3', title: '도시', uri: 'https://picsum.photos/id/1019/600/400' },
];

type Props = NativeStackScreenProps<RootStackParamList, 'List'>;

export default function ListScreen({ navigation }: Props) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {items.map((item, idx) => (
        <Animated.View
          key={item.id}
          entering={FadeIn.delay(idx * 80).duration(350)}
          layout={LinearTransition.springify()}
        >
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => navigation.navigate('Detail', item)}
          >
            <View style={styles.card}>
              <Animated.Image
                source={{ uri: item.uri }}
                style={styles.thumb}
              />
              <Animated.Text style={styles.title}>{item.title}</Animated.Text>
            </View>
          </TouchableOpacity>
        </Animated.View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 16 },
  card: { borderRadius: 12, overflow: 'hidden', backgroundColor: '#eee' },
  thumb: { width: '100%', height: 120 },
  title: { padding: 12, fontSize: 18, fontWeight: '600' },
});
