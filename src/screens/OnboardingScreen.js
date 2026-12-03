import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Image, Pressable, SafeAreaView, Text, View } from 'react-native';
import { events } from '../data/events';
import { styles } from '../styles';

export function SplashScreen() {
  return (
    <SafeAreaView style={styles.splash}>
      <StatusBar style="dark" />
      <View style={styles.splashLogo}>
        <Text style={styles.logoMark}>e</Text>
        <Text style={styles.logoText}>ventHub</Text>
      </View>
      <View style={styles.splashGlow} />
    </SafeAreaView>
  );
}

export function OnboardingScreen({ onDone, onAuth }) {
  const [page, setPage] = useState(0);
  const slides = [
    { title: 'Explore Upcoming and\nNearby Events', text: 'In publishing and graphic design, Lorem is a placeholder text commonly used.', art: 'home' },
    { title: 'We Have Modern Events\nCalendar Feature', text: 'In publishing and graphic design, Lorem is a placeholder text commonly used.', art: 'calendar' },
    { title: 'To Look Up More Events or\nActivities Nearby By Map', text: 'In publishing and graphic design, Lorem is a placeholder text commonly used.', art: 'map' },
  ];
  const slide = slides[page];

  return (
    <SafeAreaView style={styles.onboarding}>
      <StatusBar style="dark" />
      <OnboardingMockup type={slide.art} />
      <View style={styles.onboardingCopy}>
        <Text style={styles.onboardingTitle}>{slide.title}</Text>
        <Text style={styles.onboardingText}>{slide.text}</Text>
        <View style={styles.onboardingFooter}>
          <Pressable onPress={onDone} style={styles.skipButton}>
            <Text style={styles.skipText}>Skip</Text>
          </Pressable>
          <View style={styles.pagination}>
            {slides.map((_, index) => (
              <View key={index} style={[styles.pageDot, index === page && styles.pageDotActive]} />
            ))}
          </View>
          <Pressable onPress={page === 2 ? onAuth : () => setPage(page + 1)} style={styles.nextButton}>
            <Text style={styles.nextText}>{page === 2 ? 'Done' : 'Next'}</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

function OnboardingMockup({ type }) {
  return (
    <View style={styles.onboardingArt}>
      <View style={styles.mockupPhone}>
        <View style={styles.mockupStatus}>
          <Text>9:41</Text>
          <Text>••• ◔</Text>
        </View>

        {type === 'home' && (
          <>
            <View style={styles.mockupHero}>
              <Text style={styles.mockupTiny}>Current Location⌄</Text>
              <Text style={styles.mockupLocation}>New York, USA</Text>
              <Text style={styles.mockupSearch}>⌕  Search...</Text>
              <View style={styles.mockupChips}>
                <Text style={styles.mockupChipsText}>Sports</Text>
                <Text style={styles.mockupChipsText}>Music</Text>
                <Text style={styles.mockupChipsText}>Food</Text>
              </View>
            </View>
            <Text style={styles.mockupSection}>Upcoming Events</Text>
            <View style={styles.mockupCards}>
              <Image source={{ uri: events[0].image }} style={styles.mockupEventImage} />
              <Image source={{ uri: events[1].image }} style={styles.mockupEventImage} />
            </View>
            <Text style={styles.mockupEventName}>International Jazz Day</Text>
            <Text style={styles.mockupMuted}>Nearby You</Text>
          </>
        )}

        {type === 'calendar' && (
          <>
            <Text style={styles.calendarTitle}>‹ Calendar                         ⋮</Text>
            <Text style={styles.calendarMonth}>‹   March 2021   ›</Text>
            <View style={styles.calendarGrid}>
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20'].map((item, index) => (
                <Text key={`${item}-${index}`} style={[styles.calendarCell, index > 6 && index % 5 === 0 && styles.calendarHighlight]}>{item}</Text>
              ))}
            </View>
            <View style={styles.calendarEvent}>
              <Text>MON, 15TH MARCH, 2021</Text>
              <Text style={styles.calendarEventText}>Gala Music Festival</Text>
            </View>
            <View style={[styles.calendarEvent, styles.calendarEventPurple]}>
              <Text>Women's Leadership Conference</Text>
            </View>
          </>
        )}

        {type === 'map' && (
          <>
            <View style={styles.mockupMap}>
              <Text style={styles.mapLabel}>NORTHEAST{ '\n' }BELLEVUE</Text>
              <View style={[styles.mockPin, { top: 56, left: 34 }]}><Text>♫</Text></View>
              <View style={[styles.mockPin, { top: 102, right: 25 }]}><Text>✦</Text></View>
              <View style={[styles.mockPin, { bottom: 52, left: 70 }]}><Text>◉</Text></View>
            </View>
            <View style={styles.mockupChips}>
              <Text style={styles.mockupChipsText}>Sports</Text>
              <Text style={styles.mockupChipsText}>Music</Text>
              <Text style={styles.mockupChipsText}>Food</Text>
            </View>
            <View style={styles.mapEventCard}>
              <Image source={{ uri: events[1].image }} style={styles.mapThumb} />
              <Text style={styles.mockupEventName}>Jo Malone London's Mother's Day</Text>
            </View>
          </>
        )}
      </View>
    </View>
  );
}
