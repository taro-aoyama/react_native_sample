import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Button,
  Image,
  Switch,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
  Pressable,
} from 'react-native';

export default function UIComponentsScreen() {
  const [switchValue, setSwitchValue] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const handleButtonPress = () => {
    Alert.alert('ボタン', 'ボタンが押されました！');
  };

  const handleTouchablePress = () => {
    Alert.alert('TouchableOpacity', 'タッチ可能なコンポーネントです');
  };

  return (
    <ScrollView style={styles.container}>
      {/* Text コンポーネント */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Text コンポーネント</Text>
        <Text style={styles.normalText}>これは通常のテキストです</Text>
        <Text style={styles.boldText}>太字のテキスト</Text>
        <Text style={styles.coloredText}>色付きのテキスト</Text>
        <Text style={styles.largeText}>大きいテキスト</Text>
      </View>

      {/* View コンポーネント */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>View コンポーネント</Text>
        <View style={styles.boxContainer}>
          <View style={[styles.box, { backgroundColor: '#FF6B6B' }]} />
          <View style={[styles.box, { backgroundColor: '#4ECDC4' }]} />
          <View style={[styles.box, { backgroundColor: '#45B7D1' }]} />
        </View>
      </View>

      {/* Button コンポーネント */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Button コンポーネント</Text>
        <Button title="ボタンを押す" onPress={handleButtonPress} />
        <View style={{ height: 10 }} />
        <Button title="無効なボタン" onPress={() => {}} disabled />
      </View>

      {/* Image コンポーネント */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Image コンポーネント</Text>
        <Image
          source={{ uri: 'https://picsum.photos/200/200' }}
          style={styles.image}
        />
        <Text style={styles.caption}>ランダムな画像 (200x200)</Text>
      </View>

      {/* Switch コンポーネント */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Switch コンポーネント</Text>
        <View style={styles.switchContainer}>
          <Text>スイッチ: {switchValue ? 'オン' : 'オフ'}</Text>
          <Switch
            value={switchValue}
            onValueChange={setSwitchValue}
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={switchValue ? '#007AFF' : '#f4f3f4'}
          />
        </View>
      </View>

      {/* ActivityIndicator コンポーネント */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>ActivityIndicator</Text>
        <View style={styles.indicatorContainer}>
          <ActivityIndicator size="small" color="#007AFF" />
          <ActivityIndicator size="large" color="#34C759" />
        </View>
      </View>

      {/* TouchableOpacity コンポーネント */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>TouchableOpacity</Text>
        <TouchableOpacity
          style={styles.touchable}
          onPress={handleTouchablePress}
          activeOpacity={0.6}
        >
          <Text style={styles.touchableText}>タップしてください</Text>
        </TouchableOpacity>
      </View>

      {/* Pressable コンポーネント */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Pressable</Text>
        <Pressable
          style={({ pressed }) => [
            styles.pressable,
            pressed && styles.pressablePressed,
          ]}
          onPress={() => Alert.alert('Pressable', '新しいタッチコンポーネント')}
        >
          {({ pressed }) => (
            <Text style={styles.pressableText}>
              {pressed ? '押されています' : 'タップしてください'}
            </Text>
          )}
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  section: {
    backgroundColor: 'white',
    padding: 16,
    marginTop: 12,
    marginHorizontal: 16,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: '#000',
  },
  normalText: {
    fontSize: 16,
    marginBottom: 8,
  },
  boldText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  coloredText: {
    fontSize: 16,
    color: '#007AFF',
    marginBottom: 8,
  },
  largeText: {
    fontSize: 24,
    marginBottom: 8,
  },
  boxContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  box: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 12,
    alignSelf: 'center',
  },
  caption: {
    textAlign: 'center',
    marginTop: 8,
    color: '#8E8E93',
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
  },
  touchable: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  touchableText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  pressable: {
    backgroundColor: '#34C759',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  pressablePressed: {
    backgroundColor: '#2DA84A',
    transform: [{ scale: 0.98 }],
  },
  pressableText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
