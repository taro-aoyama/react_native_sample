import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Button,
  Alert,
  TouchableOpacity,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';

export default function ImageCameraScreen() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageInfo, setImageInfo] = useState<any>(null);

  // カメラの権限をリクエスト
  const requestCameraPermission = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        '権限が必要です',
        'カメラを使用するには権限が必要です'
      );
      return false;
    }
    return true;
  };

  // メディアライブラリの権限をリクエスト
  const requestMediaLibraryPermission = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        '権限が必要です',
        'フォトライブラリにアクセスするには権限が必要です'
      );
      return false;
    }
    return true;
  };

  // カメラで撮影
  const takePhoto = async () => {
    const hasPermission = await requestCameraPermission();
    if (!hasPermission) return;

    try {
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: 'images',
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled && result.assets[0]) {
        setSelectedImage(result.assets[0].uri);
        setImageInfo(result.assets[0]);
      }
    } catch (error) {
      Alert.alert('エラー', 'カメラの起動に失敗しました');
    }
  };

  // ギャラリーから選択
  const pickImage = async () => {
    const hasPermission = await requestMediaLibraryPermission();
    if (!hasPermission) return;

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: 'images',
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled && result.assets[0]) {
        setSelectedImage(result.assets[0].uri);
        setImageInfo(result.assets[0]);
      }
    } catch (error) {
      Alert.alert('エラー', '画像の選択に失敗しました');
    }
  };

  // 複数画像を選択
  const pickMultipleImages = async () => {
    const hasPermission = await requestMediaLibraryPermission();
    if (!hasPermission) return;

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: 'images',
        allowsMultipleSelection: true,
        quality: 1,
      });

      if (!result.canceled && result.assets.length > 0) {
        Alert.alert(
          '選択完了',
          `${result.assets.length}枚の画像が選択されました`
        );
        // 最初の画像を表示
        setSelectedImage(result.assets[0].uri);
        setImageInfo(result.assets[0]);
      }
    } catch (error) {
      Alert.alert('エラー', '画像の選択に失敗しました');
    }
  };

  // 画像をクリア
  const clearImage = () => {
    setSelectedImage(null);
    setImageInfo(null);
  };

  return (
    <ScrollView style={styles.container}>
      {/* 画像表示エリア */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>選択した画像</Text>
        {selectedImage ? (
          <View>
            <Image source={{ uri: selectedImage }} style={styles.image} />
            {imageInfo && (
              <View style={styles.imageInfoContainer}>
                <Text style={styles.imageInfoText}>
                  幅: {imageInfo.width}px
                </Text>
                <Text style={styles.imageInfoText}>
                  高さ: {imageInfo.height}px
                </Text>
                {imageInfo.fileSize && (
                  <Text style={styles.imageInfoText}>
                    サイズ: {(imageInfo.fileSize / 1024 / 1024).toFixed(2)}MB
                  </Text>
                )}
              </View>
            )}
            <TouchableOpacity
              style={styles.clearButton}
              onPress={clearImage}
            >
              <Text style={styles.clearButtonText}>画像をクリア</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.placeholder}>
            <Ionicons name="image-outline" size={80} color="#C7C7CC" />
            <Text style={styles.placeholderText}>画像が選択されていません</Text>
          </View>
        )}
      </View>

      {/* 操作ボタン */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>画像を選択</Text>

        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: '#007AFF' }]}
          onPress={takePhoto}
        >
          <Ionicons name="camera" size={24} color="white" />
          <Text style={styles.actionButtonText}>カメラで撮影</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: '#34C759' }]}
          onPress={pickImage}
        >
          <Ionicons name="images" size={24} color="white" />
          <Text style={styles.actionButtonText}>ギャラリーから選択</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: '#FF9500' }]}
          onPress={pickMultipleImages}
        >
          <Ionicons name="copy" size={24} color="white" />
          <Text style={styles.actionButtonText}>複数画像を選択</Text>
        </TouchableOpacity>
      </View>

      {/* サンプル画像 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>リモート画像の表示</Text>
        <View style={styles.remoteImagesContainer}>
          <Image
            source={{ uri: 'https://picsum.photos/150/150?random=1' }}
            style={styles.smallImage}
          />
          <Image
            source={{ uri: 'https://picsum.photos/150/150?random=2' }}
            style={styles.smallImage}
          />
          <Image
            source={{ uri: 'https://picsum.photos/150/150?random=3' }}
            style={styles.smallImage}
          />
        </View>
      </View>

      {/* 情報ボックス */}
      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>📸 画像処理のポイント</Text>
        <Text style={styles.infoText}>• expo-image-pickerの使用</Text>
        <Text style={styles.infoText}>• カメラとギャラリーへのアクセス</Text>
        <Text style={styles.infoText}>• 画像の編集機能（トリミング）</Text>
        <Text style={styles.infoText}>• 複数画像の選択</Text>
        <Text style={styles.infoText}>• 画像情報の取得</Text>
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
  image: {
    width: '100%',
    height: 300,
    borderRadius: 12,
    backgroundColor: '#F8F8F8',
  },
  imageInfoContainer: {
    marginTop: 12,
    padding: 12,
    backgroundColor: '#F8F8F8',
    borderRadius: 8,
  },
  imageInfoText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  placeholder: {
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F8F8',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E5EA',
    borderStyle: 'dashed',
  },
  placeholderText: {
    marginTop: 12,
    fontSize: 16,
    color: '#8E8E93',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    gap: 12,
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  clearButton: {
    marginTop: 12,
    padding: 12,
    backgroundColor: '#FF3B30',
    borderRadius: 8,
    alignItems: 'center',
  },
  clearButtonText: {
    color: 'white',
    fontSize: 15,
    fontWeight: '600',
  },
  remoteImagesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    gap: 8,
  },
  smallImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
    backgroundColor: '#F8F8F8',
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
