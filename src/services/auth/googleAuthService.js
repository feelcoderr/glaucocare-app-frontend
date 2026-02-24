import { GoogleSignin } from '@react-native-google-signin/google-signin';

GoogleSignin.configure({
  webClientId: '762154220704-q6cm8l53seatd93ahd66dq632f8p999q.apps.googleusercontent.com',
  offlineAccess: true,
});

export const handleGoogleSignIn = async () => {
  try {
    await GoogleSignin.hasPlayServices();

    // ✅ FIXED: The response structure has changed in v16+
    const response = await GoogleSignin.signIn();

    // The user data is now in response.data, not response.user
    const { idToken } = response.data || {};
    const user = response.data?.user;

    // Handle case where data might be undefined
    if (!user || !idToken) {
      return {
        success: false,
        error: 'Failed to get user information from Google',
      };
    }

    return {
      success: true,
      idToken,
      user, // This is now the correct user object
    };
  } catch (error) {
    console.log('Google Sign-In Error:', error);
    return {
      success: false,
      error: error.message,
    };
  }
};
