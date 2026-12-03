import { Image, Modal, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { categories, events } from '../data/events';
import { styles } from '../styles';

export function HomeScreen({ onOpenScreen, onOpenEvent, selectedCategory, setSelectedCategory, search, setSearch }) {
  const visibleEvents = events.filter((event) => {
    const categoryMatch = selectedCategory === 'Tất cả' || event.category === selectedCategory;
    const query = search.trim().toLowerCase();
    return categoryMatch && (!query || event.title.toLowerCase().includes(query));
  });

  return (
    <View style={styles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <View style={styles.heroTop}>
            <View>
              <Text style={styles.eyebrow}>CURRENT LOCATION⌄</Text>
              <Text style={styles.location}>New York, USA</Text>
            </View>
            <View style={styles.headerActions}>
              <Pressable onPress={() => onOpenScreen('menu')} style={styles.circleButton} accessibilityLabel="Menu">
                <Text style={styles.actionIcon}>☰</Text>
              </Pressable>
              <Pressable onPress={() => onOpenScreen('profile')} style={styles.avatar} accessibilityLabel="Hồ sơ">
                <Text style={styles.avatarText}>AS</Text>
              </Pressable>
            </View>
          </View>

          <Text style={styles.greeting}>Find something interesting{ '\n' }happening today</Text>
          <View style={styles.searchBox}>
            <Pressable onPress={() => onOpenScreen('search')}>
              <Text style={styles.searchIcon}>⌕</Text>
            </Pressable>
            <TextInput value={search} onChangeText={setSearch} placeholder="Search events..." placeholderTextColor="#aeb4d2" style={styles.searchInput} />
            <Pressable onPress={() => onOpenScreen('filter')} style={styles.filterButton} accessibilityLabel="Bộ lọc">
              <Text style={styles.filterIcon}>≡</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Explore by category</Text>
          <Text style={styles.seeAll}>See All</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryRow}>
          {categories.map((category) => {
            const active = selectedCategory === category.label;
            return (
              <Pressable key={category.label} onPress={() => setSelectedCategory(category.label)} style={[styles.category, active && styles.categoryActive]}>
                <View style={[styles.categoryIcon, { backgroundColor: active ? 'rgba(255,255,255,0.2)' : category.color }]}>
                  <Text style={[styles.categoryGlyph, active && styles.categoryGlyphActive]}>{category.icon}</Text>
                </View>
                <Text style={[styles.categoryText, active && styles.categoryTextActive]}>{category.label}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Upcoming Events</Text>
          <Pressable onPress={() => onOpenScreen('events')}>
            <Text style={styles.seeAll}>See All</Text>
          </Pressable>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.eventRow}>
          {visibleEvents.map((event) => (
            <Pressable key={event.id} onPress={() => onOpenEvent(event)} style={styles.featuredCard}>
              <Image source={{ uri: event.image }} style={styles.featuredImage} />
              <View style={styles.dateBadge}>
                <Text style={styles.dateDay}>{event.date.split(' ')[0]}</Text>
                <Text style={styles.dateMonth}>{event.date.split(' ')[2]}</Text>
              </View>
              <View style={styles.featuredInfo}>
                <Text style={styles.featuredTitle} numberOfLines={2}>{event.title}</Text>
                <Text style={styles.eventMeta}>◷  {event.time}</Text>
                <Text style={styles.eventLocation} numberOfLines={1}>⌖  {event.location}</Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>

        <Pressable onPress={() => onOpenScreen('invite')} style={styles.inviteBanner}>
          <View style={styles.bannerCopy}>
            <Text style={styles.bannerTitle}>Invite your friends</Text>
            <Text style={styles.bannerSub}>Get $20 for ticket</Text>
            <View style={styles.claimButton}>
              <Text style={styles.claimText}>INVITE</Text>
            </View>
          </View>
          <Text style={styles.bannerArt}>✦</Text>
        </Pressable>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Nearby You</Text>
          <Pressable onPress={() => onOpenScreen('map')}>
            <Text style={styles.seeAll}>See All</Text>
          </Pressable>
        </View>
        <View style={styles.nearbyList}>
          {visibleEvents.map((event) => (
            <Pressable key={`near-${event.id}`} onPress={() => onOpenEvent(event)} style={styles.nearbyCard}>
              <Image source={{ uri: event.image }} style={styles.nearbyImage} />
              <View style={styles.nearbyInfo}>
                <Text style={styles.nearbyDate}>{event.date} · {event.time}</Text>
                <Text style={styles.nearbyTitle} numberOfLines={2}>{event.title}</Text>
                <Text style={styles.eventLocation} numberOfLines={1}>⌖  {event.location}</Text>
              </View>
              <Text style={styles.bookmark}>♡</Text>
            </Pressable>
          ))}
          {visibleEvents.length === 0 && <Text style={styles.emptyText}>No events found.</Text>}
        </View>
      </ScrollView>

      <View style={styles.tabBar}>
        {['Khám phá', 'Lịch', 'Đã lưu', 'Hồ sơ'].map((tab, index) => {
          const active = index === 0;
          return (
            <Pressable
              key={tab}
              onPress={() => {
                if (tab === 'Khám phá') onOpenScreen('home');
                if (tab === 'Hồ sơ') onOpenScreen('profile');
                if (tab === 'Lịch') onOpenScreen('calendar');
                if (tab === 'Đã lưu') onOpenScreen('saved');
              }}
              style={styles.tabItem}
            >
              <Text style={[styles.tabIcon, active && styles.tabIconActive]}>{['⌂', '▣', '♡', '◉'][index]}</Text>
              <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>{tab}</Text>
            </Pressable>
          );
        })}
      </View>

      <Modal visible={false} transparent animationType="slide" onRequestClose={() => {}}>
        <View />
      </Modal>
    </View>
  );
}
