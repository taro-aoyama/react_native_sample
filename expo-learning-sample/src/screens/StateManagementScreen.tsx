import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Button,
  TouchableOpacity,
} from 'react-native';

export default function StateManagementScreen() {
  // useState の例
  const [count, setCount] = useState(0);
  const [text, setText] = useState('初期テキスト');
  const [isVisible, setIsVisible] = useState(true);

  // useEffect の例（マウント時のみ）
  useEffect(() => {
    console.log('コンポーネントがマウントされました');
    return () => {
      console.log('コンポーネントがアンマウントされます');
    };
  }, []);

  // useEffect の例（countが変更されたとき）
  useEffect(() => {
    console.log(`カウントが変更されました: ${count}`);
  }, [count]);

  // タイマーの例
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning]);

  const handleStartStop = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setSeconds(0);
    setIsRunning(false);
  };

  return (
    <ScrollView style={styles.container}>
      {/* useState の基本 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>useState - カウンター</Text>
        <View style={styles.counterContainer}>
          <TouchableOpacity
            style={styles.counterButton}
            onPress={() => setCount(count - 1)}
          >
            <Text style={styles.counterButtonText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.counterValue}>{count}</Text>
          <TouchableOpacity
            style={styles.counterButton}
            onPress={() => setCount(count + 1)}
          >
            <Text style={styles.counterButtonText}>+</Text>
          </TouchableOpacity>
        </View>
        <Button title="リセット" onPress={() => setCount(0)} />
      </View>

      {/* 複数の状態管理 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>複数の状態管理</Text>
        <View style={styles.textContainer}>
          <Text style={styles.label}>現在のテキスト:</Text>
          <Text style={styles.value}>{text}</Text>
        </View>
        <View style={styles.buttonGroup}>
          <Button
            title="テキスト1"
            onPress={() => setText('テキストが変更されました 1')}
          />
          <View style={{ height: 8 }} />
          <Button
            title="テキスト2"
            onPress={() => setText('テキストが変更されました 2')}
          />
        </View>
      </View>

      {/* 表示/非表示の切り替え */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>表示/非表示の切り替え</Text>
        <Button
          title={isVisible ? '非表示にする' : '表示する'}
          onPress={() => setIsVisible(!isVisible)}
        />
        {isVisible && (
          <View style={styles.hiddenContent}>
            <Text style={styles.hiddenText}>
              この要素は状態によって表示/非表示が切り替わります
            </Text>
          </View>
        )}
      </View>

      {/* useEffect - タイマー */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>useEffect - タイマー</Text>
        <Text style={styles.timerText}>{seconds} 秒</Text>
        <View style={styles.buttonGroup}>
          <Button
            title={isRunning ? '停止' : '開始'}
            onPress={handleStartStop}
          />
          <View style={{ height: 8 }} />
          <Button title="リセット" onPress={handleReset} />
        </View>
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            useEffectを使用してタイマーを実装しています。
            コンポーネントのクリーンアップも適切に行われます。
          </Text>
        </View>
      </View>

      {/* オブジェクト状態の管理 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>オブジェクト状態の管理</Text>
        <ObjectStateExample />
      </View>
    </ScrollView>
  );
}

// オブジェクト状態管理の例
function ObjectStateExample() {
  const [user, setUser] = useState({
    name: '山田太郎',
    age: 25,
    email: 'yamada@example.com',
  });

  const incrementAge = () => {
    setUser({ ...user, age: user.age + 1 });
  };

  const changeName = () => {
    setUser({ ...user, name: '田中花子' });
  };

  return (
    <View>
      <View style={styles.userInfo}>
        <Text style={styles.userInfoText}>名前: {user.name}</Text>
        <Text style={styles.userInfoText}>年齢: {user.age}</Text>
        <Text style={styles.userInfoText}>Email: {user.email}</Text>
      </View>
      <View style={styles.buttonGroup}>
        <Button title="年齢を増やす" onPress={incrementAge} />
        <View style={{ height: 8 }} />
        <Button title="名前を変更" onPress={changeName} />
      </View>
    </View>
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
  counterContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  counterButton: {
    backgroundColor: '#007AFF',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterButtonText: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold',
  },
  counterValue: {
    fontSize: 48,
    fontWeight: 'bold',
    marginHorizontal: 40,
    color: '#000',
  },
  textContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
  },
  buttonGroup: {
    marginTop: 8,
  },
  hiddenContent: {
    marginTop: 16,
    padding: 16,
    backgroundColor: '#E3F2FD',
    borderRadius: 8,
  },
  hiddenText: {
    fontSize: 14,
    color: '#1976D2',
  },
  timerText: {
    fontSize: 48,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    color: '#007AFF',
  },
  infoBox: {
    marginTop: 16,
    padding: 12,
    backgroundColor: '#F8F8F8',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  infoText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
  userInfo: {
    marginBottom: 16,
    padding: 12,
    backgroundColor: '#F8F8F8',
    borderRadius: 8,
  },
  userInfoText: {
    fontSize: 15,
    marginBottom: 6,
    color: '#000',
  },
});
