import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native';
import { events } from './data/events';
import { AuthScreen, ResetScreen, VerificationScreen } from './screens/AuthScreen';
import {
    EmptyEventsScreen,
    EventDetailScreen,
    EventsScreen,
    FilterScreen,
    MapScreen,
    OrganizerScreen,
    SearchScreen,
    ShareScreen,
} from './screens/EventScreens';
import { HomeScreen } from './screens/HomeScreen';
import { OnboardingScreen, SplashScreen } from './screens/OnboardingScreen';
import {
    CalendarScreen,
    ContactScreen,
    EmptyNotificationsScreen,
    InviteScreen,
    MenuScreen,
    MessagesScreen,
    NotificationsScreen,
    ProfileScreen,
    SavedScreen,
    SettingsScreen,
} from './screens/ProfileScreens';
import { styles } from './styles';

export default function App() {
  const [screen, setScreen] = useState('splash');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [search, setSearch] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    if (screen !== 'splash') return undefined;
    const timer = setTimeout(() => setScreen('onboarding'), 1400);
    return () => clearTimeout(timer);
  }, [screen]);

  if (screen === 'splash') return <SplashScreen />;
  if (screen === 'onboarding') return <OnboardingScreen onDone={() => setScreen('home')} onAuth={() => setScreen('signin')} />;
  if (screen === 'signin') return <AuthScreen mode="signin" onBack={() => setScreen('home')} onSignUp={() => setScreen('signup')} onForgot={() => setScreen('reset')} onDone={() => setScreen('home')} />;
  if (screen === 'signup') return <AuthScreen mode="signup" onBack={() => setScreen('signin')} onDone={() => setScreen('verification')} />;
  if (screen === 'verification') return <VerificationScreen onBack={() => setScreen('signup')} onDone={() => setScreen('home')} />;
  if (screen === 'reset') return <ResetScreen onBack={() => setScreen('signin')} onDone={() => setScreen('verification')} />;
  if (screen === 'events') return <EventsScreen events={events} onBack={() => setScreen('home')} onEmpty={() => setScreen('empty')} onOpen={(event) => { setSelectedEvent(event); setScreen('detail'); }} />;
  if (screen === 'detail' && selectedEvent) return <EventDetailScreen event={selectedEvent} onBack={() => { setSelectedEvent(null); setScreen('events'); }} onShare={() => setScreen('share')} onOrganizer={() => setScreen('organizer')} />;
  if (screen === 'search') return <SearchScreen events={events} onBack={() => setScreen('home')} onOpen={(event) => { setSelectedEvent(event); setScreen('detail'); }} />;
  if (screen === 'map') return <MapScreen events={events} onBack={() => setScreen('home')} onOpen={(event) => { setSelectedEvent(event); setScreen('detail'); }} />;
  if (screen === 'filter') return <FilterScreen onBack={() => setScreen('home')} onApply={(category) => { setSelectedCategory(category); setScreen('home'); }} />;
  if (screen === 'empty') return <EmptyEventsScreen onBack={() => setScreen('home')} onExplore={() => setScreen('events')} />;
  if (screen === 'menu') return <MenuScreen onBack={() => setScreen('home')} onProfile={() => setScreen('profile')} onNotifications={() => setScreen('notifications')} onCalendar={() => setScreen('calendar')} onSaved={() => setScreen('saved')} onMessages={() => setScreen('messages')} onContact={() => setScreen('contact')} onSettings={() => setScreen('settings')} />;
  if (screen === 'organizer') return <OrganizerScreen events={events} onBack={() => setScreen('detail')} onOpen={(event) => { setSelectedEvent(event); setScreen('detail'); }} />;
  if (screen === 'share') return <ShareScreen onBack={() => setScreen('detail')} />;
  if (screen === 'profile') return <ProfileScreen onBack={() => setScreen('home')} onSignIn={() => setScreen('signin')} onOnboarding={() => setScreen('onboarding')} />;
  if (screen === 'notifications') return <NotificationsScreen onBack={() => setScreen('home')} onEmpty={() => setScreen('emptyNotifications')} />;
  if (screen === 'emptyNotifications') return <EmptyNotificationsScreen onBack={() => setScreen('notifications')} />;
  if (screen === 'messages') return <MessagesScreen onBack={() => setScreen('menu')} />;
  if (screen === 'calendar') return <CalendarScreen onBack={() => setScreen('home')} onOpenEvent={(event) => { setSelectedEvent(event); setScreen('detail'); }} />;
  if (screen === 'saved') return <SavedScreen onBack={() => setScreen('home')} onOpenEvent={(event) => { setSelectedEvent(event); setScreen('detail'); }} />;
  if (screen === 'contact') return <ContactScreen onBack={() => setScreen('menu')} />;
  if (screen === 'settings') return <SettingsScreen onBack={() => setScreen('menu')} />;
  if (screen === 'invite') return <InviteScreen onBack={() => setScreen('home')} />;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <HomeScreen
        onOpenScreen={setScreen}
        onOpenEvent={(event) => {
          setSelectedEvent(event);
          setScreen('detail');
        }}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        search={search}
        setSearch={setSearch}
      />
    </SafeAreaView>
  );
}
