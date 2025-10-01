import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Button,
  Alert,
  TouchableOpacity,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

interface StoredItem {
  key: string;
  value: string;
  timestamp: string;
}

export default function StorageScreen() {
  const [key, setKey] = useState('');
  const [value, setValue] = useState('');
  const [storedItems, setStoredItems] = useState<StoredItem[]>([]);
  const [searchKey, setSearchKey] = useState('');
  const [searchResult, setSearchResult] = useState<string | null>(null);

  // コンポーネントマウント時にストレージのアイテムを読み込む
  useEffect(() => {
    loadAllItems();
  }, []);

  // すべてのアイテムを読み込む
  const loadAllItems = async () => {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const items = await AsyncStorage.multiGet(keys);

      const formattedItems: StoredItem[] = items.map(([key, value]) => ({
        key,
        value: value || '',
        timestamp: new Date().toLocaleString(),
      }));

      setStoredItems(formattedItems);
    } catch (error) {
      Alert.alert('エラー', 'データの読み込みに失敗しました');
    }
  };

  // データを保存
  const saveData = async () => {
    if (!key.trim() || !value.trim()) {
      Alert.alert('エラー', 'キーと値を入力してください');
      return;
    }

    try {
      await AsyncStorage.setItem(key, value);
      Alert.alert('成功', 'データが保存されました');
      setKey('');
      setValue('');
      loadAllItems(); // リストを更新
    } catch (error) {
      Alert.alert('エラー', 'データの保存に失敗しました');
    }
  };

  // データを読み込む
  const loadData = async () => {
    if (!searchKey.trim()) {
      Alert.alert('エラー', 'キーを入力してください');
      return;
    }

    try {
      const value = await AsyncStorage.getItem(searchKey);
      if (value !== null) {
        setSearchResult(value);
      } else {
        setSearchResult(null);
        Alert.alert('結果', 'データが見つかりませんでした');
      }
    } catch (error) {
      Alert.alert('エラー', 'データの読み込みに失敗しました');
    }
  };

  // データを削除
  const deleteData = async (itemKey: string) => {
    Alert.alert('確認', `"${itemKey}" を削除しますか?`, [
      { text: 'キャンセル', style: 'cancel' },
      {
        text: '削除',
        style: 'destructive',
        onPress: async () => {
          try {
            await AsyncStorage.removeItem(itemKey);
            Alert.alert('成功', 'データが削除されました');
            loadAllItems(); // リストを更新
          } catch (error) {
            Alert.alert('エラー', 'データの削除に失敗しました');
          }
        },
      },
    ]);
  };

  // すべてのデータを削除
  const clearAllData = async () => {
    Alert.alert(
      '確認',
      'すべてのデータを削除しますか?',
      [
        { text: 'キャンセル', style: 'cancel' },
        {
          text: 'すべて削除',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.clear();
              Alert.alert('成功', 'すべてのデータが削除されました');
              loadAllItems();
            } catch (error) {
              Alert.alert('エラー', 'データの削除に失敗しました');
            }
          },
        },
      ]
    );
  };

  // サンプルデータを保存
  const saveSampleData = async () => {
    try {
      const sampleData = {
        username: 'sample_user',
        email: 'user@example.com',
        theme: 'dark',
        language: 'ja',
      };

      await AsyncStorage.multiSet([
        ['username', sampleData.username],
        ['email', sampleData.email],
        ['theme', sampleData.theme],
        ['language', sampleData.language],
      ]);

      Alert.alert('成功', 'サンプルデータが保存されました');
      loadAllItems();
    } catch (error) {
      Alert.alert('エラー', 'サンプルデータの保存に失敗しました');
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* データ保存セクション */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>データを保存</Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>キー</Text>
          <TextInput
            style={styles.input}
            placeholder="例: username"
            value={key}
            onChangeText={setKey}
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>値</Text>
          <TextInput
            style={styles.input}
            placeholder="例: John Doe"
            value={value}
            onChangeText={setValue}
          />
        </View>

        <Button title="保存する" onPress={saveData} />
        <View style={{ height: 8 }} />
        <Button title="サンプルデータを保存" onPress={saveSampleData} />
      </View>

      {/* データ読み込みセクション */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>データを読み込む</Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>キー</Text>
          <TextInput
            style={styles.input}
            placeholder="検索するキー"
            value={searchKey}
            onChangeText={setSearchKey}
            autoCapitalize="none"
          />
        </View>

        <Button title="読み込む" onPress={loadData} />

        {searchResult !== null && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultLabel}>結果:</Text>
            <Text style={styles.resultValue}>{searchResult}</Text>
          </View>
        )}
      </View>

      {/* 保存済みデータ一覧 */}
      <View style={styles.section}>
        <View style={styles.headerRow}>
          <Text style={styles.sectionTitle}>保存済みデータ</Text>
          <TouchableOpacity onPress={loadAllItems}>
            <Ionicons name="refresh" size={24} color="#007AFF" />
          </TouchableOpacity>
        </View>

        {storedItems.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>保存されたデータがありません</Text>
          </View>
        ) : (
          <>
            {storedItems.map((item, index) => (
              <View key={index} style={styles.itemContainer}>
                <View style={styles.itemContent}>
                  <Text style={styles.itemKey}>{item.key}</Text>
                  <Text style={styles.itemValue} numberOfLines={1}>
                    {item.value}
                  </Text>
                </View>
                <TouchableOpacity onPress={() => deleteData(item.key)}>
                  <Ionicons name="trash-outline" size={20} color="#FF3B30" />
                </TouchableOpacity>
              </View>
            ))}
            <View style={{ marginTop: 12 }}>
              <Button
                title="すべてのデータを削除"
                onPress={clearAllData}
                color="#FF3B30"
              />
            </View>
          </>
        )}
      </View>

      {/* 情報ボックス */}
      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>💾 AsyncStorageのポイント</Text>
        <Text style={styles.infoText}>• キー・バリュー形式でのデータ保存</Text>
        <Text style={styles.infoText}>• 非同期での読み書き</Text>
        <Text style={styles.infoText}>• 永続的なデータストレージ</Text>
        <Text style={styles.infoText}>• アプリ設定やユーザー情報の保存に最適</Text>
        <Text style={styles.infoText}>• 文字列データのみ保存可能</Text>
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
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
    color: '#000',
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D1D6',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
  },
  resultContainer: {
    marginTop: 16,
    padding: 12,
    backgroundColor: '#E3F2FD',
    borderRadius: 8,
  },
  resultLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1976D2',
    marginBottom: 4,
  },
  resultValue: {
    fontSize: 16,
    color: '#000',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    backgroundColor: '#F8F8F8',
    borderRadius: 8,
    marginBottom: 8,
  },
  itemContent: {
    flex: 1,
    marginRight: 12,
  },
  itemKey: {
    fontSize: 15,
    fontWeight: '600',
    color: '#007AFF',
    marginBottom: 4,
  },
  itemValue: {
    fontSize: 14,
    color: '#666',
  },
  emptyContainer: {
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 15,
    color: '#8E8E93',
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
