import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SectionList,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Item {
  id: string;
  title: string;
  subtitle: string;
  color: string;
}

interface Section {
  title: string;
  data: Item[];
}

export default function ListScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [selectedTab, setSelectedTab] = useState<'flatlist' | 'sectionlist'>(
    'flatlist'
  );

  // FlatList用のデータ
  const [flatListData, setFlatListData] = useState<Item[]>(
    Array.from({ length: 20 }, (_, i) => ({
      id: `${i}`,
      title: `アイテム ${i + 1}`,
      subtitle: `これは ${i + 1} 番目のアイテムです`,
      color: getRandomColor(),
    }))
  );

  // SectionList用のデータ
  const sectionListData: Section[] = [
    {
      title: 'フルーツ',
      data: [
        {
          id: '1',
          title: 'りんご',
          subtitle: '赤くて美味しい',
          color: '#FF6B6B',
        },
        {
          id: '2',
          title: 'バナナ',
          subtitle: '黄色くて甘い',
          color: '#FFD93D',
        },
        {
          id: '3',
          title: 'オレンジ',
          subtitle: 'ビタミンC豊富',
          color: '#FF9500',
        },
      ],
    },
    {
      title: '野菜',
      data: [
        {
          id: '4',
          title: 'トマト',
          subtitle: 'リコピン豊富',
          color: '#FF6B6B',
        },
        {
          id: '5',
          title: 'レタス',
          subtitle: 'シャキシャキ',
          color: '#6BCF7F',
        },
        {
          id: '6',
          title: 'にんじん',
          subtitle: 'βカロテン',
          color: '#FF9500',
        },
      ],
    },
    {
      title: '飲み物',
      data: [
        { id: '7', title: '水', subtitle: '生命の源', color: '#4ECDC4' },
        {
          id: '8',
          title: 'お茶',
          subtitle: 'リラックス',
          color: '#95E1D3',
        },
        {
          id: '9',
          title: 'コーヒー',
          subtitle: 'カフェイン',
          color: '#8B4513',
        },
      ],
    },
  ];

  const onRefresh = () => {
    setRefreshing(true);
    // 2秒後にリフレッシュ完了
    setTimeout(() => {
      setRefreshing(false);
      Alert.alert('更新完了', 'データが更新されました');
    }, 2000);
  };

  const handleItemPress = (item: Item) => {
    Alert.alert(item.title, item.subtitle);
  };

  const handleDeleteItem = (id: string) => {
    Alert.alert('削除確認', 'このアイテムを削除しますか?', [
      { text: 'キャンセル', style: 'cancel' },
      {
        text: '削除',
        style: 'destructive',
        onPress: () => {
          setFlatListData(flatListData.filter((item) => item.id !== id));
        },
      },
    ]);
  };

  const renderFlatListItem = ({ item }: { item: Item }) => (
    <TouchableOpacity
      style={styles.listItem}
      onPress={() => handleItemPress(item)}
      activeOpacity={0.7}
    >
      <View style={[styles.itemIcon, { backgroundColor: item.color }]}>
        <Ionicons name="document-text" size={24} color="white" />
      </View>
      <View style={styles.itemContent}>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <Text style={styles.itemSubtitle}>{item.subtitle}</Text>
      </View>
      <TouchableOpacity
        onPress={() => handleDeleteItem(item.id)}
        style={styles.deleteButton}
      >
        <Ionicons name="trash-outline" size={20} color="#FF3B30" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const renderSectionItem = ({ item }: { item: Item }) => (
    <TouchableOpacity
      style={styles.sectionItem}
      onPress={() => handleItemPress(item)}
      activeOpacity={0.7}
    >
      <View style={[styles.sectionItemIcon, { backgroundColor: item.color }]} />
      <View style={styles.itemContent}>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <Text style={styles.itemSubtitle}>{item.subtitle}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
    </TouchableOpacity>
  );

  const renderSectionHeader = ({ section }: { section: Section }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>{section.title}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* タブ切り替え */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[
            styles.tab,
            selectedTab === 'flatlist' && styles.activeTab,
          ]}
          onPress={() => setSelectedTab('flatlist')}
        >
          <Text
            style={[
              styles.tabText,
              selectedTab === 'flatlist' && styles.activeTabText,
            ]}
          >
            FlatList
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tab,
            selectedTab === 'sectionlist' && styles.activeTab,
          ]}
          onPress={() => setSelectedTab('sectionlist')}
        >
          <Text
            style={[
              styles.tabText,
              selectedTab === 'sectionlist' && styles.activeTabText,
            ]}
          >
            SectionList
          </Text>
        </TouchableOpacity>
      </View>

      {/* FlatList */}
      {selectedTab === 'flatlist' && (
        <FlatList
          data={flatListData}
          renderItem={renderFlatListItem}
          keyExtractor={(item) => item.id}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          ListHeaderComponent={
            <View style={styles.listHeader}>
              <Text style={styles.listHeaderText}>
                下に引っ張ってリフレッシュ
              </Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>アイテムがありません</Text>
            </View>
          }
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      )}

      {/* SectionList */}
      {selectedTab === 'sectionlist' && (
        <SectionList
          sections={sectionListData}
          renderItem={renderSectionItem}
          renderSectionHeader={renderSectionHeader}
          keyExtractor={(item) => item.id}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          stickySectionHeadersEnabled
        />
      )}
    </View>
  );
}

function getRandomColor(): string {
  const colors = [
    '#FF6B6B',
    '#4ECDC4',
    '#45B7D1',
    '#FFA07A',
    '#98D8C8',
    '#6BCF7F',
    '#FFD93D',
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 8,
    gap: 8,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: '#F2F2F7',
  },
  activeTab: {
    backgroundColor: '#007AFF',
  },
  tabText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#8E8E93',
  },
  activeTabText: {
    color: 'white',
  },
  listHeader: {
    padding: 16,
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
  },
  listHeaderText: {
    fontSize: 14,
    color: '#1976D2',
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 16,
  },
  sectionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 16,
  },
  itemIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  sectionItemIcon: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  itemContent: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  itemSubtitle: {
    fontSize: 14,
    color: '#8E8E93',
  },
  deleteButton: {
    padding: 8,
  },
  separator: {
    height: 1,
    backgroundColor: '#E5E5EA',
  },
  sectionHeader: {
    backgroundColor: '#F2F2F7',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  sectionHeaderText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#8E8E93',
    textTransform: 'uppercase',
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#8E8E93',
  },
});
