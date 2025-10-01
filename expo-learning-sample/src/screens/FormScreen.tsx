import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Switch,
  Button,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

interface FormData {
  name: string;
  email: string;
  password: string;
  age: string;
  bio: string;
  agreedToTerms: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  age?: string;
}

export default function FormScreen() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    password: '',
    age: '',
    bio: '',
    agreedToTerms: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // バリデーション関数
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // 名前のバリデーション
    if (!formData.name.trim()) {
      newErrors.name = '名前を入力してください';
    } else if (formData.name.length < 2) {
      newErrors.name = '名前は2文字以上で入力してください';
    }

    // メールのバリデーション
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'メールアドレスを入力してください';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = '有効なメールアドレスを入力してください';
    }

    // パスワードのバリデーション
    if (!formData.password) {
      newErrors.password = 'パスワードを入力してください';
    } else if (formData.password.length < 8) {
      newErrors.password = 'パスワードは8文字以上で入力してください';
    }

    // 年齢のバリデーション
    if (formData.age) {
      const ageNum = parseInt(formData.age);
      if (isNaN(ageNum) || ageNum < 0 || ageNum > 150) {
        newErrors.age = '有効な年齢を入力してください';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    // すべてのフィールドをtouchedにする
    setTouched({
      name: true,
      email: true,
      password: true,
      age: true,
    });

    if (validateForm()) {
      if (!formData.agreedToTerms) {
        Alert.alert('エラー', '利用規約に同意してください');
        return;
      }

      Alert.alert(
        '送信完了',
        `以下の内容で登録されました:\n\n名前: ${formData.name}\nメール: ${formData.email}\n年齢: ${formData.age || '未入力'}`,
        [
          {
            text: 'OK',
            onPress: () => {
              // フォームをリセット
              setFormData({
                name: '',
                email: '',
                password: '',
                age: '',
                bio: '',
                agreedToTerms: false,
              });
              setTouched({});
              setErrors({});
            },
          },
        ]
      );
    } else {
      Alert.alert('エラー', '入力内容を確認してください');
    }
  };

  const handleBlur = (field: string) => {
    setTouched({ ...touched, [field]: true });
    validateForm();
  };

  const updateField = (field: keyof FormData, value: string | boolean) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <ScrollView style={styles.container}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ユーザー登録フォーム</Text>

          {/* 名前入力 */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>名前 *</Text>
            <TextInput
              style={[
                styles.input,
                touched.name && errors.name && styles.inputError,
              ]}
              placeholder="山田太郎"
              value={formData.name}
              onChangeText={(text) => updateField('name', text)}
              onBlur={() => handleBlur('name')}
            />
            {touched.name && errors.name && (
              <Text style={styles.errorText}>{errors.name}</Text>
            )}
          </View>

          {/* メールアドレス入力 */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>メールアドレス *</Text>
            <TextInput
              style={[
                styles.input,
                touched.email && errors.email && styles.inputError,
              ]}
              placeholder="example@email.com"
              value={formData.email}
              onChangeText={(text) => updateField('email', text)}
              onBlur={() => handleBlur('email')}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
            {touched.email && errors.email && (
              <Text style={styles.errorText}>{errors.email}</Text>
            )}
          </View>

          {/* パスワード入力 */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>パスワード *</Text>
            <TextInput
              style={[
                styles.input,
                touched.password && errors.password && styles.inputError,
              ]}
              placeholder="8文字以上"
              value={formData.password}
              onChangeText={(text) => updateField('password', text)}
              onBlur={() => handleBlur('password')}
              secureTextEntry
              autoCapitalize="none"
            />
            {touched.password && errors.password && (
              <Text style={styles.errorText}>{errors.password}</Text>
            )}
          </View>

          {/* 年齢入力 */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>年齢（任意）</Text>
            <TextInput
              style={[
                styles.input,
                touched.age && errors.age && styles.inputError,
              ]}
              placeholder="25"
              value={formData.age}
              onChangeText={(text) => updateField('age', text)}
              onBlur={() => handleBlur('age')}
              keyboardType="number-pad"
            />
            {touched.age && errors.age && (
              <Text style={styles.errorText}>{errors.age}</Text>
            )}
          </View>

          {/* 自己紹介（複数行） */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>自己紹介（任意）</Text>
            <TextInput
              style={[styles.input, styles.multilineInput]}
              placeholder="自己紹介を入力してください"
              value={formData.bio}
              onChangeText={(text) => updateField('bio', text)}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          {/* 利用規約同意 */}
          <View style={styles.switchContainer}>
            <Switch
              value={formData.agreedToTerms}
              onValueChange={(value) => updateField('agreedToTerms', value)}
              trackColor={{ false: '#767577', true: '#81b0ff' }}
              thumbColor={formData.agreedToTerms ? '#007AFF' : '#f4f3f4'}
            />
            <Text style={styles.switchLabel}>利用規約に同意する</Text>
          </View>

          {/* 送信ボタン */}
          <View style={styles.buttonContainer}>
            <Button title="登録する" onPress={handleSubmit} />
          </View>
        </View>

        {/* フォームのヒント */}
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>📝 フォームのポイント</Text>
          <Text style={styles.infoText}>• バリデーションの実装</Text>
          <Text style={styles.infoText}>• エラー表示</Text>
          <Text style={styles.infoText}>• キーボードタイプの指定</Text>
          <Text style={styles.infoText}>• セキュアテキスト入力</Text>
          <Text style={styles.infoText}>• 複数行テキスト入力</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
    margin: 16,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 20,
    color: '#000',
  },
  inputContainer: {
    marginBottom: 20,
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
  inputError: {
    borderColor: '#FF3B30',
    borderWidth: 2,
  },
  multilineInput: {
    height: 100,
    paddingTop: 12,
  },
  errorText: {
    color: '#FF3B30',
    fontSize: 13,
    marginTop: 4,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  switchLabel: {
    marginLeft: 12,
    fontSize: 15,
    color: '#000',
  },
  buttonContainer: {
    marginTop: 8,
  },
  infoBox: {
    backgroundColor: 'white',
    padding: 16,
    margin: 16,
    marginTop: 0,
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
