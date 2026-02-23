// FILE: src/screens/doctor/DoctorDetailScreen.jsx

import React, { useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Linking,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import { fetchDoctorById } from '../../store/slices/doctorSlice';
import { colors } from '../../styles/colors';

const DEFAULT_LAT = 22.792061427772357;
const DEFAULT_LNG = 79.26072314885853;

// ── Render star icons based on real rating value
const StarRating = ({ rating = 0 }) => {
  return (
    <View style={styles.stars}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Ionicons
          key={star}
          name={star <= Math.round(rating) ? 'star' : 'star-outline'}
          size={16}
          color="#FFA500"
        />
      ))}
    </View>
  );
};

const DoctorDetailScreen = ({ route, navigation }) => {
  const { doctorId } = route.params;
  const dispatch = useDispatch();
  const { selectedDoctor: doctor, isLoading } = useSelector((state) => state.doctor);

  useEffect(() => {
    if (doctorId) dispatch(fetchDoctorById(doctorId));
  }, [doctorId, dispatch]);

  const handleCall = () => {
    if (doctor?.mobile) {
      Linking.openURL(`tel:${doctor.mobile}`).catch((err) =>
        console.warn('Failed to open dialer', err)
      );
    }
  };

  const handleEmail = () => {
    if (doctor?.email) {
      Linking.openURL(`mailto:${doctor.email}`).catch((err) =>
        console.warn('Failed to open email client', err)
      );
    }
  };

  const handleGetDirections = () => {
    // 1. Use googleMapsLink if admin has set it
    if (doctor?.googleMapsLink) {
      Linking.openURL(doctor.googleMapsLink).catch((err) =>
        console.warn('Failed to open maps link', err)
      );
      return;
    }

    // 2. Use location coordinates [lng, lat]
    const coords = doctor?.location?.coordinates;
    if (Array.isArray(coords) && coords.length >= 2 && (coords[0] !== 0 || coords[1] !== 0)) {
      const [lng, lat] = coords;
      const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
      Linking.openURL(url).catch((err) => console.warn('Failed to open maps', err));
      return;
    }

    // 3. Fallback to address string search
    const { street, city, state } = doctor?.hospitalAddress || {};
    const addressParts = [street, city, state].filter(Boolean);
    if (addressParts.length > 0) {
      const query = encodeURIComponent(addressParts.join(', '));
      Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${query}`).catch((err) =>
        console.warn('Failed to open maps', err)
      );
      return;
    }

    // 4. Last resort default coords
    Linking.openURL(`https://www.google.com/maps/@${DEFAULT_LAT},${DEFAULT_LNG},15z`).catch((err) =>
      console.warn('Failed to open maps', err)
    );
  };

  if (isLoading || !doctor) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primaryDark} />
      </View>
    );
  }

  // Build full address string for Contact Info
  const { street, city, state, pincode } = doctor.hospitalAddress || {};
  const fullAddress = [street, city, state, pincode].filter(Boolean).join(', ');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Doctor Profile</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* ── Profile Card ── */}
        <View style={styles.profileCard}>
          <Image
            source={{ uri: doctor.profilePhoto || 'https://via.placeholder.com/120' }}
            style={styles.profileImage}
          />
          <View style={styles.profileInfo}>
            <Text style={styles.doctorName}>{doctor.fullname || 'Unknown Doctor'}</Text>
            <Text style={styles.qualification}>{doctor.qualification || ''}</Text>

            {doctor.specialty ? (
              <View style={styles.specialtyBadge}>
                <Text style={styles.specialtyText}>{doctor.specialty}</Text>
              </View>
            ) : null}

            {/* ── Real rating from DB ── */}
            {doctor.rating > 0 ? (
              <View style={styles.ratingContainer}>
                <StarRating rating={doctor.rating} />
                <Text style={styles.ratingText}>
                  {doctor.rating.toFixed(1)}
                  {doctor.totalReviews > 0 ? ` (${doctor.totalReviews} reviews)` : ''}
                </Text>
              </View>
            ) : null}

            <Text style={styles.experienceText}>
              {doctor.experience
                ? `${doctor.experience}+ years experience`
                : 'Experience not available'}
            </Text>
          </View>
        </View>

        {/* ── About ── */}
        {doctor.about ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About</Text>
            <Text style={styles.aboutText}>{doctor.about}</Text>
          </View>
        ) : null}

        {/* ── Education — real array from DB ── */}
        {doctor.education && doctor.education.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Education</Text>
            {doctor.education.map((item, idx) => (
              <View key={idx} style={styles.listItem}>
                <Text style={styles.bulletPoint}>•</Text>
                <Text style={styles.listText}>{item}</Text>
              </View>
            ))}
          </View>
        ) : null}

        {/* ── Availability — real array from DB ── */}
        {doctor.availability && doctor.availability.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Availability</Text>
            {doctor.availability.map((slot, idx) => (
              <View
                key={idx}
                style={[
                  styles.availabilityRow,
                  idx === doctor.availability.length - 1 && { borderBottomWidth: 0 },
                ]}>
                <Text style={styles.dayText}>{slot.day}:</Text>
                <Text style={styles.timeText}>
                  {slot.startTime} - {slot.endTime}
                </Text>
              </View>
            ))}
          </View>
        ) : null}

        {/* ── Contact Info ── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Info</Text>
          <View style={styles.contactCard}>
            {/* Email */}
            <TouchableOpacity
              style={styles.contactItem}
              onPress={handleEmail}
              disabled={!doctor.email}>
              <Ionicons name="mail-outline" size={20} color={colors.primaryDark} />
              <Text style={styles.contactText}>{doctor.email || 'Not available'}</Text>
            </TouchableOpacity>

            {/* Mobile */}
            <TouchableOpacity
              style={styles.contactItem}
              onPress={handleCall}
              disabled={!doctor.mobile}>
              <Ionicons name="call-outline" size={20} color={colors.primaryDark} />
              <Text style={styles.contactText}>{doctor.mobile || 'Not available'}</Text>
            </TouchableOpacity>

            {/* Full address */}
            {fullAddress ? (
              <View style={styles.contactItem}>
                <Ionicons name="location-outline" size={20} color={colors.primaryDark} />
                <Text style={styles.contactText}>{fullAddress}</Text>
              </View>
            ) : null}

            {/* Languages */}
            {doctor.languages && doctor.languages.length > 0 && (
              <View style={styles.contactItem}>
                <Ionicons name="chatbubble-outline" size={20} color={colors.primaryDark} />
                <Text style={styles.contactText}>{doctor.languages.join(', ')}</Text>
              </View>
            )}
          </View>
        </View>

        {/* ── Get Directions Button ── */}
        <TouchableOpacity style={styles.directionsButton} onPress={handleGetDirections}>
          <Ionicons
            name="navigate-outline"
            size={18}
            color={colors.white}
            style={{ marginRight: 8 }}
          />
          <Text style={styles.directionsButtonText}>Get Directions</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
    fontFamily: 'Poppins_600SemiBold',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },

  // Profile Card
  profileCard: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  profileImage: {
    width: 120,
    height: 140,
    borderRadius: 12,
    backgroundColor: '#E3F2FD',
  },
  profileInfo: {
    flex: 1,
    marginLeft: 16,
  },
  doctorName: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    fontFamily: 'Poppins_700Bold',
    marginBottom: 4,
  },
  qualification: {
    fontSize: 13,
    color: colors.textSecondary,
    fontFamily: 'Poppins_400Regular',
    marginBottom: 8,
  },
  specialtyBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 8,
  },
  specialtyText: {
    fontSize: 12,
    color: colors.primaryDark,
    fontFamily: 'Poppins_500Medium',
  },
  ratingContainer: {
    marginBottom: 6,
  },
  stars: {
    flexDirection: 'row',
    marginBottom: 2,
  },
  ratingText: {
    fontSize: 13,
    color: colors.textPrimary,
    fontFamily: 'Poppins_500Medium',
  },
  experienceText: {
    fontSize: 13,
    color: colors.textSecondary,
    fontFamily: 'Poppins_400Regular',
  },

  // Sections
  section: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    fontFamily: 'Poppins_600SemiBold',
    marginBottom: 12,
  },
  aboutText: {
    fontSize: 14,
    color: colors.textSecondary,
    fontFamily: 'Poppins_400Regular',
    lineHeight: 22,
  },

  // Education list
  listItem: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  bulletPoint: {
    fontSize: 14,
    color: colors.textPrimary,
    marginRight: 8,
    lineHeight: 20,
  },
  listText: {
    flex: 1,
    fontSize: 14,
    color: colors.textSecondary,
    fontFamily: 'Poppins_400Regular',
    lineHeight: 20,
  },

  // Availability
  availabilityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  dayText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textPrimary,
    fontFamily: 'Poppins_500Medium',
  },
  timeText: {
    fontSize: 14,
    color: colors.textSecondary,
    fontFamily: 'Poppins_400Regular',
  },

  // Contact
  contactCard: {
    gap: 12,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
  },
  contactText: {
    flex: 1,
    fontSize: 14,
    color: colors.textSecondary,
    fontFamily: 'Poppins_400Regular',
    marginLeft: 12,
  },

  // Directions
  directionsButton: {
    flexDirection: 'row',
    backgroundColor: colors.primaryDark,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  directionsButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Poppins_600SemiBold',
  },
});

export default DoctorDetailScreen;
