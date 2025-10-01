import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

// スクリーンのインポート
import HomeScreen from '../screens/HomeScreen';
import UIComponentsScreen from '../screens/UIComponentsScreen';
import StateManagementScreen from '../screens/StateManagementScreen';
import FormScreen from '../screens/FormScreen';
import ListScreen from '../screens/ListScreen';
import ImageCameraScreen from '../screens/ImageCameraScreen';
import StorageScreen from '../screens/StorageScreen';
import AnimationScreen from '../screens/AnimationScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// ホームタブのスタックナビゲーター
function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="HomeMain"
        component={HomeScreen}
        options={{ title: 'ホーム' }}
      />
      <Stack.Screen
        name="UIComponents"
        component={UIComponentsScreen}
        options={{ title: 'UIコンポーネント' }}
      />
      <Stack.Screen
        name="StateManagement"
        component={StateManagementScreen}
        options={{ title: '状態管理' }}
      />
      <Stack.Screen
        name="Form"
        component={FormScreen}
        options={{ title: 'フォーム入力' }}
      />
    </Stack.Navigator>
  );
}

// リストタブのスタックナビゲーター
function ListStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="ListMain"
        component={ListScreen}
        options={{ title: 'リスト表示' }}
      />
    </Stack.Navigator>
  );
}

// メディアタブのスタックナビゲーター
function MediaStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="ImageCamera"
        component={ImageCameraScreen}
        options={{ title: '画像とカメラ' }}
      />
    </Stack.Navigator>
  );
}

// その他タブのスタックナビゲーター
function OthersStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="StorageMain"
        component={StorageScreen}
        options={{ title: 'ストレージ' }}
      />
      <Stack.Screen
        name="Animation"
        component={AnimationScreen}
        options={{ title: 'アニメーション' }}
      />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: keyof typeof Ionicons.glyphMap = 'home';

            if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'List') {
              iconName = focused ? 'list' : 'list-outline';
            } else if (route.name === 'Media') {
              iconName = focused ? 'camera' : 'camera-outline';
            } else if (route.name === 'Others') {
              iconName = focused ? 'settings' : 'settings-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#007AFF',
          tabBarInactiveTintColor: 'gray',
          headerShown: false,
        })}
      >
        <Tab.Screen
          name="Home"
          component={HomeStack}
          options={{ title: 'ホーム' }}
        />
        <Tab.Screen
          name="List"
          component={ListStack}
          options={{ title: 'リスト' }}
        />
        <Tab.Screen
          name="Media"
          component={MediaStack}
          options={{ title: 'メディア' }}
        />
        <Tab.Screen
          name="Others"
          component={OthersStack}
          options={{ title: 'その他' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
