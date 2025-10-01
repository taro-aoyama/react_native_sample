import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Animated,
  Easing,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function AnimationScreen() {
  // フェードインアニメーション
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const runFadeIn = () => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  };

  // スケールアニメーション
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const runScale = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.5,
        duration: 500,
        easing: Easing.elastic(1),
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  };

  // 移動アニメーション
  const translateAnim = useRef(new Animated.Value(0)).current;

  const runTranslate = () => {
    translateAnim.setValue(0);
    Animated.timing(translateAnim, {
      toValue: width - 150,
      duration: 1500,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      useNativeDriver: true,
    }).start(() => {
      // アニメーション完了後にリセット
      translateAnim.setValue(0);
    });
  };

  // 回転アニメーション
  const rotateAnim = useRef(new Animated.Value(0)).current;

  const runRotate = () => {
    rotateAnim.setValue(0);
    Animated.timing(rotateAnim, {
      toValue: 1,
      duration: 1000,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start();
  };

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  // スプリングアニメーション
  const springAnim = useRef(new Animated.Value(1)).current;

  const runSpring = () => {
    springAnim.setValue(1);
    Animated.spring(springAnim, {
      toValue: 1.3,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start(() => {
      Animated.spring(springAnim, {
        toValue: 1,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      }).start();
    });
  };

  // ループアニメーション
  const loopAnim = useRef(new Animated.Value(0)).current;
  const [isLooping, setIsLooping] = useState(false);

  const runLoop = () => {
    if (isLooping) {
      setIsLooping(false);
      loopAnim.stopAnimation();
      loopAnim.setValue(0);
    } else {
      setIsLooping(true);
      loopAnim.setValue(0);
      Animated.loop(
        Animated.sequence([
          Animated.timing(loopAnim, {
            toValue: 1,
            duration: 1000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(loopAnim, {
            toValue: 0,
            duration: 1000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  };

  const loopTranslate = loopAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 100],
  });

  // 複合アニメーション
  const complexAnim = useRef(new Animated.Value(0)).current;

  const runComplexAnimation = () => {
    complexAnim.setValue(0);
    Animated.parallel([
      Animated.timing(complexAnim, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      }),
    ]).start(() => {
      complexAnim.setValue(0);
    });
  };

  const complexOpacity = complexAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 0.3, 1],
  });

  const complexScale = complexAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 1.5, 1],
  });

  const complexRotate = complexAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <ScrollView style={styles.container}>
      {/* フェードインアニメーション */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>フェードイン</Text>
        <View style={styles.animationContainer}>
          <Animated.View
            style={[
              styles.animatedBox,
              { opacity: fadeAnim, backgroundColor: '#007AFF' },
            ]}
          >
            <Text style={styles.boxText}>Fade</Text>
          </Animated.View>
        </View>
        <TouchableOpacity style={styles.button} onPress={runFadeIn}>
          <Text style={styles.buttonText}>実行</Text>
        </TouchableOpacity>
      </View>

      {/* スケールアニメーション */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>スケール</Text>
        <View style={styles.animationContainer}>
          <Animated.View
            style={[
              styles.animatedBox,
              { transform: [{ scale: scaleAnim }], backgroundColor: '#34C759' },
            ]}
          >
            <Text style={styles.boxText}>Scale</Text>
          </Animated.View>
        </View>
        <TouchableOpacity style={styles.button} onPress={runScale}>
          <Text style={styles.buttonText}>実行</Text>
        </TouchableOpacity>
      </View>

      {/* 移動アニメーション */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>移動</Text>
        <View style={styles.animationContainer}>
          <Animated.View
            style={[
              styles.animatedBox,
              {
                transform: [{ translateX: translateAnim }],
                backgroundColor: '#FF9500',
              },
            ]}
          >
            <Ionicons name="arrow-forward" size={32} color="white" />
          </Animated.View>
        </View>
        <TouchableOpacity style={styles.button} onPress={runTranslate}>
          <Text style={styles.buttonText}>実行</Text>
        </TouchableOpacity>
      </View>

      {/* 回転アニメーション */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>回転</Text>
        <View style={styles.animationContainer}>
          <Animated.View
            style={[
              styles.animatedBox,
              { transform: [{ rotate: spin }], backgroundColor: '#FF3B30' },
            ]}
          >
            <Ionicons name="sync" size={32} color="white" />
          </Animated.View>
        </View>
        <TouchableOpacity style={styles.button} onPress={runRotate}>
          <Text style={styles.buttonText}>実行</Text>
        </TouchableOpacity>
      </View>

      {/* スプリングアニメーション */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>スプリング</Text>
        <View style={styles.animationContainer}>
          <Animated.View
            style={[
              styles.animatedBox,
              {
                transform: [{ scale: springAnim }],
                backgroundColor: '#AF52DE',
              },
            ]}
          >
            <Ionicons name="infinite" size={32} color="white" />
          </Animated.View>
        </View>
        <TouchableOpacity style={styles.button} onPress={runSpring}>
          <Text style={styles.buttonText}>実行</Text>
        </TouchableOpacity>
      </View>

      {/* ループアニメーション */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>ループ</Text>
        <View style={styles.animationContainer}>
          <Animated.View
            style={[
              styles.animatedBox,
              {
                transform: [{ translateY: loopTranslate }],
                backgroundColor: '#00C7BE',
              },
            ]}
          >
            <Ionicons name="repeat" size={32} color="white" />
          </Animated.View>
        </View>
        <TouchableOpacity style={styles.button} onPress={runLoop}>
          <Text style={styles.buttonText}>
            {isLooping ? '停止' : '開始'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* 複合アニメーション */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>複合アニメーション</Text>
        <View style={styles.animationContainer}>
          <Animated.View
            style={[
              styles.animatedBox,
              {
                opacity: complexOpacity,
                transform: [
                  { scale: complexScale },
                  { rotate: complexRotate },
                ],
                backgroundColor: '#FF2D55',
              },
            ]}
          >
            <Ionicons name="star" size={32} color="white" />
          </Animated.View>
        </View>
        <TouchableOpacity style={styles.button} onPress={runComplexAnimation}>
          <Text style={styles.buttonText}>実行</Text>
        </TouchableOpacity>
      </View>

      {/* 情報ボックス */}
      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>✨ アニメーションのポイント</Text>
        <Text style={styles.infoText}>• Animated APIの使用</Text>
        <Text style={styles.infoText}>• useNativeDriverでパフォーマンス向上</Text>
        <Text style={styles.infoText}>• timing, spring, loopなど様々なタイプ</Text>
        <Text style={styles.infoText}>• interpolateで値の変換</Text>
        <Text style={styles.infoText}>• parallel, sequenceで複合アニメーション</Text>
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
    marginBottom: 16,
    color: '#000',
  },
  animationContainer: {
    height: 150,
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginBottom: 16,
    backgroundColor: '#F8F8F8',
    borderRadius: 8,
  },
  animatedBox: {
    width: 80,
    height: 80,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  boxText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  infoBox: {
    backgroundColor: 'white',
    padding: 16,
    margin: 16,
    marginTop: 12,
    borderRadius: 12,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    color: '#000',
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 6,
    lineHeight: 20,
  },
});
