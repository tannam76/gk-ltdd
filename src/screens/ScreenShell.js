import { Pressable, SafeAreaView, Text, View } from 'react-native';
import { styles } from '../styles';

export function ScreenShell({ children, onBack, title, right }) {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.topBar}>
        <Pressable onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>‹</Text>
        </Pressable>
        <Text style={styles.topTitle}>{title}</Text>
        {right || <View style={styles.topSpacer} />}
      </View>
      {children}
    </SafeAreaView>
  );
}
