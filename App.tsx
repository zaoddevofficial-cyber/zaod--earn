// App.tsx
import React, { useEffect, useState } from 'react';
import { StatusBar, View, LogBox } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';

import Navigation from './src/navigation';
import SplashScreen from './src/screens/SplashScreen';
import { Colors } from './src/theme';
import { AuthService, DB } from './src/services/firebase';
import { useStore } from './src/store';
import {
  initializeMobileAds,
  InterstitialAdManager,
  RewardedAdManager,
  AppOpenAdManager,
} from './src/services/admob';
import { SecurityUtils } from './src/utils/security';
import { Messaging } from './src/services/firebase';

LogBox.ignoreLogs([
  'Non-serializable values were found in the navigation state',
  'ViewPropTypes will be removed',
]);

export default function App() {
  const [splashDone, setSplashDone] = useState(false);
  const { setUser, setAuthenticated, setLoading, reset } = useStore();

  useEffect(() => {
    // 1. Init AdMob
    initializeMobileAds().then(() => {
      InterstitialAdManager.load();
      RewardedAdManager.load();
      AppOpenAdManager.load();
    });

    // 2. Push notification permission
    Messaging.requestPermission().catch(() => {});

    // 3. Auth listener
    const unsub = AuthService.onAuthStateChanged(async user => {
      if (user) {
        try {
          const doc = await DB.user(user.uid).get();
          if (doc.exists) {
            const data = doc.data() as any;
            if (!data.isBanned) {
              setUser(data);
              setAuthenticated(true);
              // Background: register device security
              SecurityUtils.registerDevice(user.uid).catch(() => {});
              // FCM token
              Messaging.getToken()
                .then(token => {
                  if (token) DB.user(user.uid).update({ fcmToken: token });
                })
                .catch(() => {});
            } else {
              await AuthService.signOut();
              reset();
            }
          }
        } catch (e) {
          console.log('Auth state error:', e);
        }
      } else {
        reset();
        setAuthenticated(false);
      }
      setLoading(false);
    });

    // 4. App open ad (show after first launch)
    setTimeout(() => AppOpenAdManager.maybeShow(), 3000);

    return () => unsub();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar
          barStyle="light-content"
          backgroundColor={Colors.background}
          translucent={false}
        />
        {!splashDone ? (
          <SplashScreen onDone={() => setSplashDone(true)} />
        ) : (
          <Navigation />
        )}
        <Toast
          config={{
            success: ({ text1, text2 }: any) => (
              <View
                style={{
                  backgroundColor: Colors.backgroundCard,
                  borderLeftWidth: 4,
                  borderLeftColor: Colors.success,
                  borderRadius: 12,
                  padding: 14,
                  marginHorizontal: 16,
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.3,
                  shadowRadius: 8,
                  elevation: 8,
                }}>
                <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                  <View
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 16,
                      backgroundColor: Colors.success + '20',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                    <View
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: 5,
                        backgroundColor: Colors.success,
                      }}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    {text1 && (
                      <View style={{ fontSize: 14, fontWeight: '700', color: Colors.textPrimary } as any}>
                        <View />
                      </View>
                    )}
                  </View>
                </View>
              </View>
            ),
          }}
        />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
