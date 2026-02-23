import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Platform, View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const ACCENT = '#C8A96E';
const BG_CARD = '#13131D';
const BORDER = '#242436';
const TEXT_DIM = '#3A3A52';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Tabs
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: {
            backgroundColor: BG_CARD,
            borderTopColor: BORDER,
            borderTopWidth: 1,
            height: Platform.OS === 'ios' ? 86 : 64,
            paddingBottom: Platform.OS === 'ios' ? 28 : 10,
            paddingTop: 10,
            elevation: 0,
            shadowOpacity: 0,
          },
          tabBarActiveTintColor: ACCENT,
          tabBarInactiveTintColor: TEXT_DIM,
          tabBarLabelStyle: {
            fontSize: 10,
            fontWeight: '700',
            letterSpacing: 0.8,
            textTransform: 'uppercase',
          },
          tabBarIcon: ({ focused, color }) => {
            const icons = {
              index: focused ? 'swap-horizontal' : 'swap-horizontal-outline',
              reference: focused ? 'library' : 'library-outline',
            };
            return (
              <View
                style={[
                  styles.iconWrap,
                  focused && { backgroundColor: ACCENT + '22' },
                ]}
              >
                <Ionicons name={icons[route.name]} size={20} color={color} />
              </View>
            );
          },
        })}
      >
        <Tabs.Screen name="index" options={{ title: 'Unit Converter' }} />
        <Tabs.Screen name="reference" options={{ title: 'Reference' }} />
      </Tabs>
    </>
  );
}

const styles = StyleSheet.create({
  iconWrap: {
    width: 38,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
