import { Image, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { events } from '../data/events';
import { styles } from '../styles';
import { ScreenShell } from './ScreenShell';

export function ProfileScreen({ onBack, onSignIn, onOnboarding }) {
  return (
    <ScreenShell title="Hồ sơ" onBack={onBack} right={<Text style={styles.headerIcon}>⋮</Text>}>
      <ScrollView contentContainerStyle={styles.profilePage}>
        <View style={styles.profileAvatar}><Text style={styles.profileInitial}>AS</Text></View>
        <Text style={styles.profileName}>Ashfak Sayem</Text>
        <Text style={styles.profileHandle}>ashfak@example.com</Text>

        <View style={styles.stats}>
          <Stat value="350" label="Đang theo dõi" />
          <Stat value="346" label="Người theo dõi" />
          <Stat value="12" label="Sự kiện" />
        </View>

        <Pressable onPress={onSignIn} style={styles.outlineButton}>
          <Text style={styles.outlineText}>ĐĂNG NHẬP / ĐĂNG KÝ</Text>
        </Pressable>

        <Text style={styles.profileSection}>Tài khoản</Text>
        {[
          ['Thông tin cá nhân', '○'],
          ['Sự kiện đã lưu', '♡'],
          ['Lịch sử đặt vé', '▣'],
          ['Cài đặt', '⚙'],
        ].map(([item, icon]) => (
          <View key={item} style={styles.menuRow}>
            <Text style={styles.menuIcon}>{icon}</Text>
            <Text style={styles.menuText}>{item}</Text>
            <Text style={styles.menuArrow}>›</Text>
          </View>
        ))}

        <Pressable onPress={onOnboarding} style={styles.onboardingLink}>
          <Text style={styles.switchLink}>Xem lại hướng dẫn onboarding</Text>
        </Pressable>
      </ScrollView>
    </ScreenShell>
  );
}

export function NotificationsScreen({ onBack, onEmpty }) {
  return (
    <ScreenShell title="Thông báo" onBack={onBack} right={<Text style={styles.headerIcon}>⋮</Text>}>
      <ScrollView contentContainerStyle={styles.notificationPage}>
        <Text style={styles.notificationDate}>HÔM NAY</Text>
        {['David Silva đã mời bạn tham gia sự kiện', 'Adnan Safi bắt đầu theo dõi bạn', 'Joan Baker thích sự kiện Jazz tối nay', 'Clara Tolson đã tham gia Gala Music Festival'].map((item, index) => (
          <View key={item} style={styles.notificationRow}>
            <View style={[styles.notifyAvatar, { backgroundColor: ['#ffd9c9', '#d7e7ff', '#e2d9ff', '#d5f0e7'][index] }]}>
              <Text>{['DS', 'AS', 'JB', 'CT'][index]}</Text>
            </View>
            <View style={styles.notificationCopy}>
              <Text style={styles.notificationText}>{item}</Text>
              <Text style={styles.notificationTime}>{index + 1} giờ trước</Text>
            </View>
            {index === 0 && (
              <Pressable style={styles.acceptButton}><Text style={styles.acceptText}>ĐỒNG Ý</Text></Pressable>
            )}
          </View>
        ))}
        <Pressable onPress={onEmpty} style={styles.emptyLink}>
          <Text style={styles.switchLink}>Xem trạng thái chưa có thông báo</Text>
        </Pressable>
      </ScrollView>
    </ScreenShell>
  );
}

export function EmptyNotificationsScreen({ onBack }) {
  return (
    <ScreenShell title="Thông báo" onBack={onBack} right={<Text style={styles.headerIcon}>⋮</Text>}>
      <View style={styles.emptyPage}>
        <View style={styles.emptyNotifyIcon}>
          <Text style={styles.emptyBell}>♧</Text>
          <View style={styles.emptyBadge}><Text style={styles.emptyBadgeText}>0</Text></View>
        </View>
        <Text style={styles.emptyTitle}>Chưa có thông báo</Text>
        <Text style={styles.emptyDescription}>Bạn sẽ thấy lời mời, lượt thích và cập nhật mới ở đây.</Text>
      </View>
    </ScreenShell>
  );
}

export function MenuScreen({ onBack, onProfile, onNotifications, onCalendar, onSaved, onMessages, onContact, onSettings }) {
  return (
    <ScreenShell title="Menu" onBack={onBack}>
      <View style={styles.menuPage}>
        <View style={styles.menuProfile}>
          <View style={styles.avatar}><Text style={styles.avatarText}>AS</Text></View>
          <View>
            <Text style={styles.menuName}>Ashfak Sayem</Text>
            <Text style={styles.menuEmail}>ashfak@example.com</Text>
          </View>
        </View>

        {[
          ['Hồ sơ của tôi', '○', onProfile],
          ['Tin nhắn', '▱', onMessages],
          ['Lịch của tôi', '▦', onCalendar],
          ['Đã lưu', '♡', onSaved],
          ['Liên hệ', '✉', onContact],
          ['Cài đặt', '⚙', onSettings],
          ['Trợ giúp & FAQ', '?', onNotifications],
        ].map(([item, icon, action]) => (
          <Pressable
            key={item}
            onPress={() => action?.()}
            style={styles.menuLine}
          >
            <Text style={styles.menuLineIcon}>{icon}</Text>
            <Text style={styles.menuText}>{item}</Text>
            <Text style={styles.menuArrow}>›</Text>
          </Pressable>
        ))}

        <Pressable style={styles.upgradeButton}>
          <Text style={styles.upgradeText}>NÂNG CẤP PRO</Text>
        </Pressable>
      </View>
    </ScreenShell>
  );
}

export function InviteScreen({ onBack }) {
  return (
    <ScreenShell title="Mời bạn bè" onBack={onBack}>
      <View style={styles.invitePage}>
        <Text style={styles.inviteTitle}>Cùng bạn bè tạo kỷ niệm</Text>
        <Text style={styles.formSubtitle}>Chia sẻ EventHub với những người bạn yêu quý.</Text>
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
        <Pressable onPress={onBack} style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>ĐÓNG  →</Text>
        </Pressable>
      </View>
    </ScreenShell>
  );
}

export function MessagesScreen({ onBack }) {
  return (
    <ScreenShell title="Tin nhắn" onBack={onBack} right={<Text style={styles.headerIcon}>✎</Text>}>
      <ScrollView contentContainerStyle={styles.notificationPage}>
        {[
          ['David Silva', 'Mình vừa gửi link vé cho bạn.', '2 phút trước'],
          ['Ashfak Sayem', 'Cuộc họp trước sự kiện đã được xác nhận.', '1 giờ trước'],
          ['Joan Baker', 'Bạn có muốn mình đặt chỗ cho bạn không?', 'Hôm qua'],
        ].map(([name, preview, time]) => (
          <View key={name} style={styles.notificationRow}>
            <View style={[styles.notifyAvatar, { backgroundColor: '#d7e7ff' }]}><Text>{name.split(' ').map((item) => item[0]).slice(0, 2).join('')}</Text></View>
            <View style={styles.notificationCopy}>
              <Text style={styles.notificationText}>{name}</Text>
              <Text style={styles.notificationTime}>{preview}</Text>
            </View>
            <Text style={styles.notificationTime}>{time}</Text>
          </View>
        ))}
      </ScrollView>
    </ScreenShell>
  );
}

export function CalendarScreen({ onBack, onOpenEvent }) {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dates = [27, 28, 29, 30, 31, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23];

  return (
    <ScreenShell title="Lịch của tôi" onBack={onBack} right={<Text style={styles.headerIcon}>＋</Text>}>
      <ScrollView contentContainerStyle={styles.listPage}>
        <View style={styles.calendarMiniWrap}>
          <Text style={styles.calendarMonthTitle}>MARCH 2021</Text>
          <View style={styles.calendarMiniGrid}>
            {days.map((day) => <Text key={day} style={styles.calendarMiniHead}>{day}</Text>)}
            {dates.map((date, index) => (
              <View key={`${date}-${index}`} style={[styles.calendarMiniCell, date === 15 && styles.calendarMiniCellActive]}>
                <Text style={[styles.calendarMiniText, date === 15 && styles.calendarMiniTextActive]}>{date}</Text>
              </View>
            ))}
          </View>
        </View>

        <Text style={styles.filterHeading}>Sự kiện sắp tới</Text>
        {events.slice(0, 2).map((event) => (
          <Pressable key={`calendar-${event.id}`} onPress={() => onOpenEvent(event)} style={styles.eventListItem}>
            <Image source={{ uri: event.image }} style={styles.eventListImage} />
            <View style={styles.eventListCopy}>
              <Text style={styles.eventListDate}>{event.date}</Text>
              <Text style={styles.eventListTitle} numberOfLines={2}>{event.title}</Text>
              <Text style={styles.eventLocation}>{event.location}</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </ScreenShell>
  );
}

export function SavedScreen({ onBack, onOpenEvent }) {
  return (
    <ScreenShell title="Đã lưu" onBack={onBack}>
      <ScrollView contentContainerStyle={styles.listPage}>
        <Text style={styles.resultTitle}>Sự kiện bạn đã lưu</Text>
        {events.map((event) => (
          <Pressable key={`saved-${event.id}`} onPress={() => onOpenEvent(event)} style={styles.eventListItem}>
            <Image source={{ uri: event.image }} style={styles.eventListImage} />
            <View style={styles.eventListCopy}>
              <Text style={styles.eventListDate}>{event.date} · {event.time}</Text>
              <Text style={styles.eventListTitle} numberOfLines={2}>{event.title}</Text>
              <Text style={styles.eventLocation}>{event.location}</Text>
            </View>
            <Text style={styles.listBookmark}>♥</Text>
          </Pressable>
        ))}
      </ScrollView>
    </ScreenShell>
  );
}

export function ContactScreen({ onBack }) {
  return (
    <ScreenShell title="Liên hệ" onBack={onBack}>
      <View style={styles.formPage}>
        <Text style={styles.formTitle}>Chúng tôi luôn sẵn sàng hỗ trợ</Text>
        <Text style={styles.formSubtitle}>Hãy gửi câu hỏi hoặc đề xuất cho đội ngũ EventHub.</Text>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Tên</Text>
          <TextInput value="Ashfak Sayem" style={styles.fieldInput} editable={false} />
        </View>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Email</Text>
          <TextInput value="ashfak@example.com" style={styles.fieldInput} editable={false} />
        </View>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Tin nhắn</Text>
          <TextInput
            value="Tôi muốn hỏi thêm về vé và lịch trình sự kiện."
            style={[styles.fieldInput, { height: 100, textAlignVertical: 'top', paddingTop: 14 }]}
            editable={false}
            multiline
          />
        </View>

        <Pressable onPress={onBack} style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>GỬI TIN NHẮN  →</Text>
        </Pressable>
      </View>
    </ScreenShell>
  );
}

export function SettingsScreen({ onBack }) {
  return (
    <ScreenShell title="Cài đặt" onBack={onBack}>
      <ScrollView contentContainerStyle={styles.menuPage}>
        {[
          ['Thông báo', 'Bật'],
          ['Cá nhân hóa', 'Đã bật'],
          ['Bảo mật', 'Quản lý'],
          ['Ngôn ngữ', 'Tiếng Việt'],
          ['Trợ giúp & FAQ', 'Xem'],
        ].map(([label, value]) => (
          <View key={label} style={styles.menuLine}>
            <Text style={styles.menuText}>{label}</Text>
            <Text style={styles.menuArrow}>{value}</Text>
          </View>
        ))}
        <Pressable onPress={onBack} style={styles.resetButton}>
          <Text style={styles.resetText}>LƯU THAY ĐỔI</Text>
        </Pressable>
      </ScrollView>
    </ScreenShell>
  );
}

function Stat({ value, label }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}
