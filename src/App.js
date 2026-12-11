import React from 'react';
import { ActivityIndicator, StatusBar, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider, useSelector } from 'react-redux';
import store from './Store/configureStore';

// Auth Screens
import WelcomeScreen from './screens/WelcomeScreen';
import LoginScreen from './screens/LoginScreen';
import SignUpScreen from './screens/SignUpScreen';
import ForgotPasswordScreen from './screens/ForgotPasswordScreen';

// Dashboard Screens
import ProfileScreen from './screens/ProfileScreen';
import EditProfileScreen from './screens/EditProfileScreen';
import FeedScreen from './screens/FeedScreen';

// Icons & Theme
import ProfileIcon from './components/ProfileIcon';
import FeedIcon from './components/FeedIcon';
import { COLORS, FONTS, FONT_WEIGHTS } from './theme';

import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const renderFeedIcon = ({ color }) => <FeedIcon color={color} />;
const renderProfileIcon = ({ color }) => <ProfileIcon color={color} />;

function Dashboard() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.tabInactive,
        tabBarLabelStyle: { fontFamily: FONTS.primary, fontWeight: FONT_WEIGHTS.semiBold },
        tabBarStyle: { backgroundColor: COLORS.white, borderTopColor: COLORS.divider },
      }}>
      <Tab.Screen name="Feed" component={FeedScreen} options={{ tabBarIcon: renderFeedIcon }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarIcon: renderProfileIcon }} />
    </Tab.Navigator>
  );
}

function RootNavigator() {
  const dispatch = useDispatch();
  // Read the user directly from Redux instead of AuthContext
  const user = useSelector((state) => state.AUTH.user);
  
  // The starter template's AuthReducer sets `submitting` during requests
  const loading = useSelector((state) => state.AUTH.submitting);
  useEffect(() => {
    dispatch({ type: 'APP_START' });
  }, [dispatch]);

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={COLORS.primary} />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: COLORS.white } }}>
      {user ? (
        <>
          <Stack.Screen name="Dashboard" component={Dashboard} />
          <Stack.Screen name="EditProfile" component={EditProfileScreen} />
        </>
      ) : (
        <>
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="SignUp" component={SignUpScreen} />
          <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      {/* Provider wraps the navigator so all screens can access the Redux store */}
      <Provider store={store}>
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </Provider>
    </SafeAreaProvider>
  );
}