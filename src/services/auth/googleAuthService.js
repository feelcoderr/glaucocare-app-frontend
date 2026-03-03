import { GoogleSignin } from '@react-native-google-signin/google-signin';

// Configure Google Sign-In (call this ONCE when app starts)
GoogleSignin.configure({
  webClientId: '762154220704-q6cm8l53seatd93ahd66dq632f8p999q.apps.googleusercontent.com', // Web client ID
  iosClientId: '762154220704-dvg2961e6i6kjca2vrf79hp1q3nkh0s9.apps.googleusercontent.com', // iOS client ID
  offlineAccess: true,
});

export const handleGoogleSignIn = async () => {
  try {
    await GoogleSignin.hasPlayServices();

    const response = await GoogleSignin.signIn();

    // Extract data from response
    const { idToken } = response.data || {};
    const user = response.data?.user;

    if (!user || !idToken) {
      return {
        success: false,
        error: 'Failed to get user information from Google',
      };
    }

    return {
      success: true,
      idToken,
      user,
    };
  } catch (error) {
    console.log('Google Sign-In Error:', error);
    return {
      success: false,
      error: error.message,
    };
  }
};
