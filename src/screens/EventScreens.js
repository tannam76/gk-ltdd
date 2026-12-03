import { useState } from 'react';
import { Image, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { categories, events } from '../data/events';
import { styles } from '../styles';
import { ScreenShell } from './ScreenShell';

export function EventsScreen({ events: list, onBack, onEmpty, onOpen }) {
  return (
    <ScreenShell title="Events" onBack={onBack} right={<Pressable onPress={onEmpty}><Text style={styles.headerIcon}>⋮</Text></Pressable>}>
      <ScrollView contentContainerStyle={styles.listPage}>
        <View style={styles.segment}>
          <Text style={styles.segmentActive}>UPCOMING</Text>
          <Text style={styles.segmentText}>PAST EVENTS</Text>
        </View>
        {list.map((event) => (
          <EventListItem key={event.id} event={event} onPress={() => onOpen(event)} />
        ))}
      </ScrollView>
    </ScreenShell>
  );
}

export function SearchScreen({ events: list, onBack, onOpen }) {
  const [query, setQuery] = useState('');
  const results = list.filter((event) => event.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <ScreenShell title="Tìm kiếm" onBack={onBack}>
      <View style={styles.searchPage}>
        <View style={styles.searchLarge}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput autoFocus value={query} onChangeText={setQuery} placeholder="Tìm kiếm sự kiện..." placeholderTextColor="#aeb3c1" style={styles.searchLargeInput} />
        </View>
        <Text style={styles.resultTitle}>{query ? `${results.length} kết quả` : 'Sự kiện phổ biến'}</Text>
        {results.map((event) => (
          <EventListItem key={event.id} event={event} onPress={() => onOpen(event)} />
        ))}
      </View>
    </ScreenShell>
  );
}

export function EventDetailScreen({ event, onBack, onShare, onOrganizer }) {
  return (
    <ScreenShell title="Chi tiết sự kiện" onBack={onBack} right={<View style={styles.detailActions}><Pressable onPress={onShare}><Text style={styles.headerIcon}>⇧</Text></Pressable><Text style={styles.headerIcon}>♡</Text></View>}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Image source={{ uri: event.image }} style={styles.detailHeroImage} />
        <View style={styles.detailPage}>
          <Text style={styles.detailCategory}>{event.category.toUpperCase()}</Text>
          <Text style={styles.detailPageTitle}>{event.title}</Text>

          <View style={styles.detailInfoRow}>
            <Text style={styles.detailInfoIcon}>◷</Text>
            <View>
              <Text style={styles.detailInfoLabel}>Ngày và giờ</Text>
              <Text style={styles.detailInfoValue}>{event.date} · {event.time}</Text>
            </View>
          </View>

          <View style={styles.detailInfoRow}>
            <Text style={styles.detailInfoIcon}>⌖</Text>
            <View>
              <Text style={styles.detailInfoLabel}>Địa điểm</Text>
              <Text style={styles.detailInfoValue}>{event.location}</Text>
            </View>
          </View>

          <Text style={styles.aboutTitle}>Về sự kiện</Text>
          <Text style={styles.aboutText}>Hãy cùng bạn bè tận hưởng một trải nghiệm đáng nhớ. Những hoạt động thú vị và không gian tuyệt vời đang chờ bạn tại sự kiện này.</Text>

          <Pressable onPress={onOrganizer} style={styles.organizer}>
            <View style={styles.organizerAvatar}><Text>AS</Text></View>
            <View>
              <Text style={styles.detailInfoLabel}>Người tổ chức</Text>
              <Text style={styles.detailInfoValue}>Ashfak Sayem</Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </Pressable>
        </View>
      </ScrollView>

      <View style={styles.ticketBar}>
        <View>
          <Text style={styles.ticketLabel}>Giá vé</Text>
          <Text style={styles.ticketPrice}>{event.price}</Text>
        </View>
        <Pressable style={styles.buyButton}>
          <Text style={styles.buyText}>MUA VÉ  →</Text>
        </Pressable>
      </View>
    </ScreenShell>
  );
}

export function FilterScreen({ onBack, onApply }) {
  const [category, setCategory] = useState('Tất cả');

  return (
    <ScreenShell title="Bộ lọc" onBack={onBack}>
      <ScrollView contentContainerStyle={styles.filterPage}>
        <Text style={styles.filterHeading}>Danh mục</Text>
        <View style={styles.filterChoices}>
          {categories.map((item) => (
            <Pressable key={item.label} onPress={() => setCategory(item.label)} style={[styles.filterChoice, category === item.label && styles.filterChoiceActive]}>
              <Text style={styles.categoryGlyph}>{item.icon}</Text>
              <Text style={[styles.filterChoiceText, category === item.label && styles.filterChoiceTextActive]}>{item.label}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.filterHeading}>Thời gian</Text>
        <View style={styles.timeChoices}>
          {['Hôm nay', 'Ngày mai', 'Tuần này'].map((item, index) => (
            <Pressable key={item} style={[styles.timeChoice, index === 1 && styles.timeChoiceActive]}>
              <Text style={[styles.timeChoiceText, index === 1 && styles.timeChoiceTextActive]}>{item}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.filterHeading}>Địa điểm</Text>
        <View style={styles.locationChoice}>
          <Text style={styles.detailInfoIcon}>⌖</Text>
          <Text style={styles.locationChoiceText}>New York, USA</Text>
          <Text style={styles.menuArrow}>›</Text>
        </View>

        <Text style={styles.filterHeading}>Khoảng giá</Text>
        <View style={styles.priceTrack}>
          <View style={styles.priceFill} />
          <View style={[styles.priceKnob, { left: 24 }]} />
          <View style={[styles.priceKnob, { right: 24 }]} />
        </View>
        <View style={styles.priceLabels}>
          <Text>$20</Text>
          <Text>$120</Text>
        </View>

        <View style={styles.filterActions}>
          <Pressable onPress={onBack} style={styles.resetButton}>
            <Text style={styles.resetText}>ĐẶT LẠI</Text>
          </Pressable>
          <Pressable onPress={() => onApply(category)} style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>ÁP DỤNG  →</Text>
          </Pressable>
        </View>
      </ScrollView>
    </ScreenShell>
  );
}

export function EmptyEventsScreen({ onBack, onExplore }) {
  return (
    <ScreenShell title="Sự kiện" onBack={onBack}>
      <View style={styles.emptyPage}>
        <View style={styles.emptyIllustration}>
          <Text style={styles.emptyCalendar}>▦</Text>
          <Text style={styles.emptyClock}>◷</Text>
        </View>
        <Text style={styles.emptyTitle}>Không có sự kiện sắp tới</Text>
        <Text style={styles.emptyDescription}>Bạn chưa có sự kiện nào trong khu vực. Hãy khám phá và tìm trải nghiệm mới.</Text>
        <Pressable onPress={onExplore} style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>KHÁM PHÁ SỰ KIỆN  →</Text>
        </Pressable>
      </View>
    </ScreenShell>
  );
}

export function MapScreen({ events: list, onBack, onOpen }) {
  return (
    <ScreenShell title="Bản đồ sự kiện" onBack={onBack} right={<Text style={styles.headerIcon}>⌖</Text>}>
      <View style={styles.mapPage}>
        <View style={styles.mapCanvas}>
          <Text style={styles.mapRoad}>NORTHEAST{ '\n' }BELLEVUE</Text>
          {list.map((event, index) => (
            <Pressable key={event.id} onPress={() => onOpen(event)} style={[styles.mapPin, { top: 58 + index * 78, left: 72 + index * 82 }]}>
              <Text style={styles.mapPinText}>{['♫', '✦', '◉'][index]}</Text>
            </Pressable>
          ))}
          <View style={styles.mapSearch}>
            <Text style={styles.searchIcon}>⌕</Text>
            <Text style={styles.mapSearchText}>Tìm địa điểm hoặc sự kiện</Text>
          </View>
        </View>

        <Text style={styles.mapResultTitle}>Sự kiện quanh bạn</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {list.map((event) => (
            <Pressable key={`map-${event.id}`} onPress={() => onOpen(event)} style={styles.mapEvent}>
              <Image source={{ uri: event.image }} style={styles.mapEventImage} />
              <Text style={styles.mapEventTitle} numberOfLines={1}>{event.title}</Text>
              <Text style={styles.eventLocation}>{event.location}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>
    </ScreenShell>
  );
}

function EventListItem({ event, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.eventListItem}>
      <Image source={{ uri: event.image }} style={styles.eventListImage} />
      <View style={styles.eventListCopy}>
        <Text style={styles.eventListDate}>{event.date} · {event.time}</Text>
        <Text style={styles.eventListTitle} numberOfLines={2}>{event.title}</Text>
        <Text style={styles.eventLocation}>{event.location}</Text>
      </View>
      <Text style={styles.listBookmark}>♡</Text>
    </Pressable>
  );
}

export function OrganizerScreen({ events: list, onBack, onOpen }) {
  const [tab, setTab] = useState('GIỚI THIỆU');

  return (
    <ScreenShell title="Hồ sơ người tổ chức" onBack={onBack} right={<Text style={styles.headerIcon}>⋮</Text>}>
      <ScrollView contentContainerStyle={styles.organizerPage}>
        <View style={styles.organizerLargeAvatar}><Text style={styles.profileInitial}>DS</Text></View>
        <Text style={styles.profileName}>David Silvia</Text>
        <Text style={styles.profileHandle}>350 Đang theo dõi  ·  346 Người theo dõi</Text>

        <View style={styles.organizerActions}>
          <Pressable style={styles.followLarge}><Text style={styles.buyText}>＋ THEO DÕI</Text></Pressable>
          <Pressable style={styles.messageButton}><Text style={styles.followText}>NHẮN TIN</Text></Pressable>
        </View>

        <View style={styles.profileTabs}>
          {['GIỚI THIỆU', 'SỰ KIỆN', 'ĐÁNH GIÁ'].map((item) => (
            <Pressable key={item} onPress={() => setTab(item)}>
              <Text style={[styles.profileTab, tab === item && styles.profileTabActive]}>{item}</Text>
            </Pressable>
          ))}
        </View>

        {tab === 'GIỚI THIỆU' && <Text style={styles.aboutText}>Enjoy your favorite music and a lovely day with friends and family. Food from local food trucks will be available for purchase.</Text>}
        {tab === 'SỰ KIỆN' && list.map((event) => <EventListItem key={event.id} event={event} onPress={() => onOpen(event)} />)}
        {tab === 'ĐÁNH GIÁ' && ['Rocks Velkenjenk', 'Angelina Zolly', 'Zenifero Bolex'].map((name) => (
          <View key={name} style={styles.reviewRow}>
            <View style={styles.reviewAvatar}><Text>AS</Text></View>
            <View style={styles.reviewCopy}>
              <Text style={styles.eventListTitle}>{name}</Text>
              <Text style={styles.stars}>★★★★★</Text>
              <Text style={styles.aboutText}>Một trải nghiệm tuyệt vời, sự kiện được tổ chức rất tốt.</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </ScreenShell>
  );
}

export function ShareScreen({ onBack }) {
  return (
    <ScreenShell title="Chia sẻ" onBack={onBack}>
      <View style={styles.sharePage}>
        <Image source={{ uri: events[0].image }} style={styles.shareHero} />
        <Text style={styles.shareTitle}>{events[0].title}</Text>
        <Text style={styles.shareSubtitle}>Chia sẻ sự kiện này với bạn bè</Text>
        <View style={styles.shareGrid}>
          {['Copy link', 'WhatsApp', 'Facebook', 'Messenger', 'Twitter', 'Instagram'].map((item, index) => (
            <Pressable key={item} style={styles.shareItem}>
              <View style={[styles.shareCircle, { backgroundColor: ['#eef0ff', '#ddf6e9', '#e3edff', '#f0e5ff', '#e0f5ff', '#ffe6ec'][index] }]}>
                <Text style={styles.shareGlyph}>{['□', '◉', 'f', '✦', '♥', '◎'][index]}</Text>
              </View>
              <Text style={styles.shareLabel}>{item}</Text>
            </Pressable>
          ))}
        </View>
        <Pressable onPress={onBack} style={styles.resetButton}>
          <Text style={styles.resetText}>HỦY</Text>
        </Pressable>
      </View>
    </ScreenShell>
  );
}
