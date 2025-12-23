import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import Svg, {Path} from 'react-native-svg';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {RootStackParamList} from '../types/navigation';

type VerificationScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Verification'
>;

type VerificationScreenRouteProp = RouteProp<RootStackParamList, 'Verification'>;

// Image URLs from Figma
const IMAGES = {
  backArrow: 'https://www.figma.com/api/mcp/asset/d676203d-6c56-4c4e-a512-34aa2d060bfd',
  ellipse1: 'https://www.figma.com/api/mcp/asset/39ba1026-4260-4dc8-a113-d699c124e2db',
  ellipse2: 'https://www.figma.com/api/mcp/asset/8e24aa25-9ee5-47bf-96c4-50ba5a565453',
};

const VerificationScreen = () => {
  const [otp, setOtp] = useState(['', '', '', '', '']);
  const [timer, setTimer] = useState(92); // 01:32 in seconds
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef<(TextInput | null)[]>([]);
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<VerificationScreenNavigationProp>();
  const route = useRoute<VerificationScreenRouteProp>();
  const phoneNumber = route.params?.phoneNumber || '+91 786 787 980';

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleOtpChange = (text: string, index: number) => {
    // Only allow single digit
    if (text.length > 1) {
      text = text.slice(-1);
    }

    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    // Auto-focus next input
    if (text && index < 4) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    // Handle backspace
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    if (canResend) {
      setTimer(92);
      setCanResend(false);
      setOtp(['', '', '', '', '']);
      inputRefs.current[0]?.focus();
    }
  };

  const handleConfirm = () => {
    const code = otp.join('');
    if (code.length === 5) {
      // Handle verification logic here
      console.log('Verification code:', code);
    }
  };

  return (
    <View style={styles.container}>
      {/* Background Gradients */}
      <View style={styles.backgroundContainer}>
        <Image
          source={{uri: IMAGES.ellipse1}}
          style={styles.ellipse1}
          resizeMode="contain"
        />
        <Image
          source={{uri: IMAGES.ellipse2}}
          style={styles.ellipse2}
          resizeMode="contain"
        />
      </View>

      <View
        style={[
          styles.contentWrapper,
          {paddingTop: insets.top + 54, paddingBottom: insets.bottom + 20},
        ]}>
        {/* Back Button */}
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.7}
          onPress={() => navigation.goBack()}>
          <Svg width="18.67" height="18.67" viewBox="0 0 24 24" fill="none">
            <Path
              d="M15 18L9 12L15 6"
              stroke="#1D1B20"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </TouchableOpacity>

        {/* Main Content */}
        <View style={styles.mainContent}>
          {/* Title and Description */}
          <View style={styles.textContainer}>
            <Text style={styles.title}>Verification code</Text>
            <Text style={styles.description}>
              <Text style={styles.descriptionText}>
                We have sent the verification code to your WhatsApp{' '}
              </Text>
              <Text style={styles.phoneNumber}>{phoneNumber}</Text>
            </Text>
          </View>

          {/* OTP Input Section */}
          <View style={styles.otpSection}>
            <View style={styles.otpContainer}>
              {/* Timer */}
              <Text style={styles.timer}>{formatTimer(timer)}</Text>

              {/* OTP Input Fields */}
              <View style={styles.otpInputs}>
                {otp.map((digit, index) => (
                    <TextInput
                      key={index}
                      ref={ref => {
                        inputRefs.current[index] = ref;
                      }}
                      style={[
                      styles.otpInput,
                      digit ? styles.otpInputFilled : null,
                      index < 4 ? styles.otpInputSpacing : null,
                    ]}
                    value={digit}
                    onChangeText={text => handleOtpChange(text, index)}
                    onKeyPress={e => handleKeyPress(e, index)}
                    keyboardType="number-pad"
                    maxLength={1}
                    selectTextOnFocus
                    placeholder="-"
                    placeholderTextColor="#8f8f8f"
                  />
                ))}
              </View>

              {/* Resend Text */}
              <Text style={styles.resendText}>
                <Text style={styles.resendTextRegular}>
                  Don't receive the OTP?{' '}
                </Text>
                <Text
                  style={[
                    styles.resendLink,
                    canResend && styles.resendLinkActive,
                  ]}
                  onPress={handleResend}>
                  Resend
                </Text>
              </Text>
            </View>

            {/* Confirm Button */}
            <TouchableOpacity
              style={[
                styles.confirmButton,
                otp.join('').length !== 5 && styles.confirmButtonDisabled,
              ]}
              onPress={handleConfirm}
              disabled={otp.join('').length !== 5}
              activeOpacity={0.8}>
              <Text style={styles.confirmButtonText}>Confirm</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  backgroundContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
  ellipse1: {
    position: 'absolute',
    left: -209,
    top: -121,
    width: 457,
    height: 457,
    opacity: 0.3,
  },
  ellipse2: {
    position: 'absolute',
    left: 137,
    top: 368,
    width: 457,
    height: 457,
    opacity: 0.3,
  },
  contentWrapper: {
    paddingHorizontal: 16,
    height: 357,
    zIndex: 1,
  },
  backButton: {
    width: 28,
    height: 28,
    marginBottom: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainContent: {
    height: 295,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textContainer: {
    alignItems: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1A1A1A',
    textAlign: 'center',
    lineHeight: 31.2,
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#4D4D4D',
    textAlign: 'center',
    lineHeight: 19.2,
  },
  descriptionText: {
    color: '#666666',
  },
  phoneNumber: {
    fontWeight: '700',
    color: '#666666',
  },
  otpSection: {
    width: '100%',
  },
  otpContainer: {
    width: '100%',
    marginBottom: 26,
  },
  timer: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E88E5',
    textAlign: 'center',
    lineHeight: 19.2,
    marginBottom: 16,
  },
  otpInputs: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  otpInput: {
    flex: 1,
    backgroundColor: '#F8F8F8',
    borderWidth: 1,
    borderColor: '#C7C7C7',
    borderRadius: 9,
    height: 44,
    fontSize: 14,
    textAlign: 'center',
    color: '#2E2E2E',
    fontWeight: '400',
  },
  otpInputSpacing: {
    marginRight: 6,
  },
  otpInputFilled: {
    borderColor: '#1E88E5',
  },
  resendText: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 16.8,
  },
  resendTextRegular: {
    color: '#616161',
  },
  resendLink: {
    color: '#808080',
  },
  resendLinkActive: {
    color: '#1E88E5',
  },
  confirmButton: {
    backgroundColor: '#000000',
    borderRadius: 8,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 18,
    width: '100%',
  },
  confirmButtonDisabled: {
    opacity: 0.5,
  },
  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '400',
    textAlign: 'center',
  },
});

export default VerificationScreen;

