import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useNavigation} from '@react-navigation/native';
import {RootStackParamList} from '../types/navigation';

const {width} = Dimensions.get('window');

type SignupScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Signup'
>;

// Image URLs from Figma
const IMAGES = {
  background: 'https://www.figma.com/api/mcp/asset/f605a646-b222-484e-badd-7a29a9b9503b',
  woman: 'https://www.figma.com/api/mcp/asset/c92d3f0c-a318-4058-9c5c-4c2d5941ff0a',
  buybuxLogo: 'https://www.figma.com/api/mcp/asset/d9587602-6c57-469c-892c-166f7465e95f',
  womanMask: 'https://www.figma.com/api/mcp/asset/c9c6eb76-0a33-4538-b756-17e968cf170c',
  dividerLine: 'https://www.figma.com/api/mcp/asset/8af7621c-ac85-41ad-adce-0e32b6768d7b',
};

const SignupScreen = () => {
  const [mobileNumber, setMobileNumber] = useState('');
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<SignupScreenNavigationProp>();

  const handleGetVerificationCode = () => {
    if (mobileNumber.trim()) {
      navigation.navigate('Verification', {phoneNumber: mobileNumber});
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Header Section with Yellow Gradient Background */}
        <View style={styles.headerSection}>
          <LinearGradient
            colors={['#FFCE09', '#F9D95B']}
            start={{x: 0, y: 0}}
            end={{x: 0.97, y: 0.97}}
            style={styles.gradientContainer}>
            {/* Background Pattern Image */}
            <Image
              source={{uri: IMAGES.background}}
              style={styles.backgroundPattern}
              resizeMode="cover"
            />
            
            {/* BUYBUX Logo */}
            <View style={styles.logoContainer}>
              <Image
                source={{uri: IMAGES.buybuxLogo}}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>

            {/* Woman Image */}
            <View style={styles.womanImageContainer}>
              <Image
                source={{uri: IMAGES.woman}}
                style={styles.womanImage}
                resizeMode="cover"
              />
            </View>
          </LinearGradient>
        </View>

        {/* Form Section - White Card */}
        <View style={[styles.formSection, {paddingBottom: insets.bottom + 20}]}>
          <View style={styles.formContent}>
            {/* Title */}
            <View style={styles.titleContainer}>
              <Text style={styles.title}>
                <Text style={styles.titleGrey}>Create new </Text>
                <Text style={styles.titleBold}>Buybux</Text>
                <Text style={styles.titleGrey}> account</Text>
              </Text>
            </View>

            {/* Form Fields */}
            <View style={styles.formFields}>
              {/* Mobile Number Input */}
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="Enter mobile number"
                  placeholderTextColor="#8f8f8f"
                  value={mobileNumber}
                  onChangeText={setMobileNumber}
                  keyboardType="phone-pad"
                />
              </View>

              {/* Get Verification Code Button */}
              <TouchableOpacity
                style={styles.primaryButton}
                activeOpacity={0.8}
                onPress={handleGetVerificationCode}>
                <Text style={styles.primaryButtonText}>Get verification code</Text>
              </TouchableOpacity>

              {/* OR Divider */}
              <View style={styles.dividerContainer}>
                <View style={styles.dividerLine} />
                <View style={styles.dividerTextContainer}>
                  <Text style={styles.dividerText}>OR</Text>
                </View>
              </View>

              {/* Continue with Email Button */}
              <TouchableOpacity style={styles.secondaryButton} activeOpacity={0.8}>
                <Text style={styles.secondaryButtonText}>Continue with Email</Text>
              </TouchableOpacity>

              {/* Login Link */}
              <View style={styles.loginLinkContainer}>
                <Text style={styles.loginText}>
                  Already have an account? <Text style={styles.loginLink}>Log in</Text>
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    flexGrow: 1,
  },
  headerSection: {
    height: 376,
    width: '100%',
  },
  gradientContainer: {
    width: '100%',
    height: '100%',
    position: 'relative',
    overflow: 'hidden',
  },
  backgroundPattern: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    opacity: 0.2,
  },
  logoContainer: {
    position: 'absolute',
    top: 34,
    left: (width - 197) / 2,
    width: 197,
    height: 292,
    zIndex: 2,
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  womanImageContainer: {
    position: 'absolute',
    top: 51,
    left: -34,
    width: 548,
    height: 325,
    overflow: 'hidden',
    zIndex: 1,
  },
  womanImage: {
    width: '100%',
    height: '100%',
  },
  formSection: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    paddingTop: 20,
    paddingHorizontal: 16,
    minHeight: 586,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -8,
    },
    shadowOpacity: 0.08,
    shadowRadius: 33.5,
    elevation: 8,
  },
  formContent: {
    flex: 1,
  },
  titleContainer: {
    marginBottom: 28,
  },
  title: {
    fontSize: 28,
    lineHeight: 33.6,
    width: 228,
  },
  titleGrey: {
    color: '#666666',
    fontWeight: '500',
  },
  titleBold: {
    color: '#1A1A1A',
    fontWeight: '500',
  },
  formFields: {
    alignItems: 'flex-end',
  },
  inputContainer: {
    width: '100%',
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#F8F8F8',
    borderWidth: 1,
    borderColor: '#C7C7C7',
    borderRadius: 9,
    height: 44,
    paddingHorizontal: 16,
    fontSize: 14,
    color: '#2E2E2E',
  },
  primaryButton: {
    backgroundColor: '#000000',
    borderRadius: 8,
    height: 44,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 18,
    marginBottom: 28,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '400',
    textAlign: 'center',
  },
  dividerContainer: {
    width: '100%',
    position: 'relative',
    height: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 28,
  },
  dividerLine: {
    position: 'absolute',
    width: '100%',
    height: 1,
    backgroundColor: '#AFB2B6',
    left: 0,
    top: 0,
  },
  dividerTextContainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  dividerText: {
    fontSize: 14,
    color: '#808080',
    textAlign: 'center',
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: '#7E7E7E',
    borderRadius: 9,
    height: 44,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 18,
    backgroundColor: '#FFFFFF',
    marginBottom: 14,
  },
  secondaryButtonText: {
    color: '#2E2E2E',
    fontSize: 14,
    fontWeight: '400',
    textAlign: 'center',
  },
  loginLinkContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: 14,
  },
  loginText: {
    fontSize: 14,
    color: '#616161',
    textAlign: 'center',
  },
  loginLink: {
    color: '#0055FF',
  },
});

export default SignupScreen;

