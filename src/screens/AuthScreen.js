import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { styles } from '../styles';
import { ScreenShell } from './ScreenShell';

export function AuthScreen({ mode, onBack, onSignUp, onForgot, onDone }) {
  const signIn = mode === 'signin';

  return (
    <ScreenShell title={signIn ? 'Đăng nhập' : 'Đăng ký'} onBack={onBack}>
      <ScrollView contentContainerStyle={styles.formPage}>
        <View style={styles.authLogo}>
          <Text style={styles.logoMark}>e</Text>
          <Text style={styles.logoText}>ventHub</Text>
        </View>
        <Text style={styles.formTitle}>{signIn ? 'Chào mừng trở lại!' : 'Tạo tài khoản mới'}</Text>
        <Text style={styles.formSubtitle}>{signIn ? 'Đăng nhập để tiếp tục khám phá sự kiện.' : 'Tham gia EventHub và bắt đầu khám phá.'}</Text>

        {!signIn && <Field label="Họ và tên" placeholder="Nguyễn Văn A" />}
        <Field label="Email" placeholder="abc@email.com" />
        <Field label="Mật khẩu" placeholder="Nhập mật khẩu" secure />

        <Pressable onPress={onDone} style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>{signIn ? 'ĐĂNG NHẬP' : 'ĐĂNG KÝ'}  →</Text>
        </Pressable>

        {signIn && (
          <Pressable onPress={onForgot}>
            <Text style={styles.forgotText}>Quên mật khẩu?</Text>
          </Pressable>
        )}

        <Text style={styles.orText}>HOẶC</Text>
        <Pressable style={styles.socialButton}>
          <Text style={styles.socialGoogle}>G</Text>
          <Text style={styles.socialText}>Tiếp tục với Google</Text>
        </Pressable>
        <Pressable style={styles.socialButton}>
          <Text style={styles.socialFacebook}>f</Text>
          <Text style={styles.socialText}>Tiếp tục với Facebook</Text>
        </Pressable>

        <Text style={styles.switchText}>
          {signIn ? 'Chưa có tài khoản?' : 'Đã có tài khoản?'}{' '}
          <Pressable onPress={signIn ? onSignUp : onBack}>
            <Text style={styles.switchLink}>{signIn ? ' Đăng ký' : ' Đăng nhập'}</Text>
          </Pressable>
        </Text>
      </ScrollView>
    </ScreenShell>
  );
}

export function VerificationScreen({ onBack, onDone }) {
  return (
    <ScreenShell title="Xác thực" onBack={onBack}>
      <View style={styles.centerPage}>
        <View style={styles.verifyIcon}><Text>✉</Text></View>
        <Text style={styles.formTitle}>Kiểm tra email của bạn</Text>
        <Text style={styles.formSubtitle}>Mã xác thực đã được gửi đến abc@email.com</Text>
        <View style={styles.codeRow}>
          {[1, 2, 3, 4].map((item) => (
            <TextInput key={item} style={styles.codeInput} maxLength={1} keyboardType="number-pad" />
          ))}
        </View>
        <Pressable onPress={onDone} style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>TIẾP TỤC  →</Text>
        </Pressable>
        <Text style={styles.resendText}>Gửi lại mã sau 0:20</Text>
      </View>
    </ScreenShell>
  );
}

export function ResetScreen({ onBack, onDone }) {
  return (
    <ScreenShell title="Đặt lại mật khẩu" onBack={onBack}>
      <View style={styles.formPage}>
        <Text style={styles.formTitle}>Bạn quên mật khẩu?</Text>
        <Text style={styles.formSubtitle}>Nhập email để nhận liên kết đặt lại mật khẩu.</Text>
        <Field label="Email" placeholder="abc@email.com" />
        <Pressable onPress={onDone} style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>GỬI EMAIL  →</Text>
        </Pressable>
      </View>
    </ScreenShell>
  );
}

function Field({ label, placeholder, secure }) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput placeholder={placeholder} placeholderTextColor="#aeb3c1" secureTextEntry={secure} style={styles.fieldInput} />
    </View>
  );
}
