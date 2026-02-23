// // FILE: src/screens/doctor/DoctorListScreen.jsx
// // Doctor List Screen with Search and Filters
// // ============================================================================

// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   FlatList,
//   Image,
//   ActivityIndicator,
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { useDispatch, useSelector } from 'react-redux';
// import { Ionicons } from '@expo/vector-icons';
// import { fetchDoctors, setFilters } from '../../store/slices/doctorSlice';
// import { colors } from '../../styles/colors';

// const DoctorListScreen = ({ navigation }) => {
//   const dispatch = useDispatch();
//   const { doctors, isLoading, filters, pagination } = useSelector((state) => state.doctor);

//   const [searchQuery, setSearchQuery] = useState('');
//   const [location, setLocation] = useState('Ahmedabad, Gujarat');

//   useEffect(() => {
//     dispatch(fetchDoctors(filters));
//   }, [filters]);

//   const handleSearch = () => {
//     dispatch(setFilters({ search: searchQuery, page: 1 }));
//   };

//   const renderDoctorCard = ({ item }) => (
//     <TouchableOpacity
//       style={styles.doctorCard}
//       onPress={() => navigation.navigate('DoctorDetail', { doctorId: item._id })}>
//       <Image source={{ uri: item.profilePhoto }} style={styles.doctorImage} />
//       <View style={styles.doctorInfo}>
//         <View style={styles.doctorHeader}>
//           <View style={styles.doctorNameContainer}>
//             <Text style={styles.doctorName}>{item.fullname}</Text>
//             <Text style={styles.doctorSpecialty}>{item.specialty}</Text>
//           </View>
//         </View>

//         <View style={styles.hospitalInfo}>
//           <Ionicons name="location-outline" size={16} color={colors.textSecondary} />
//           <Text style={styles.hospitalText}>{item.hospitalName}</Text>
//         </View>

//         <View style={styles.availabilityContainer}>
//           <Text style={styles.availabilityLabel}>Availability Today:</Text>
//           <Text style={styles.availabilityTime}>10:00 AM - 6:00 PM</Text>
//         </View>

//         <View style={styles.seeMoreContainer}>
//           <TouchableOpacity
//             style={styles.seeMoreButton}
//             onPress={() => navigation.navigate('DoctorDetail', { doctorId: item._id })}>
//             <Text style={styles.seeMoreText}>See More</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </TouchableOpacity>
//   );

//   return (
//     <SafeAreaView style={styles.container} edges={['top']}>
//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Find Doctors</Text>
//         <View style={{ width: 24 }} />
//       </View>

//       {/* Search Bar */}
//       <View style={styles.searchContainer}>
//         <Ionicons name="search" size={20} color={colors.textSecondary} />
//         <TextInput
//           style={styles.searchInput}
//           placeholder="Search doctors, specialties..."
//           placeholderTextColor={colors.textSecondary}
//           value={searchQuery}
//           onChangeText={setSearchQuery}
//           onSubmitEditing={handleSearch}
//         />
//       </View>

//       {/* Doctors List */}
//       {isLoading ? (
//         <View style={styles.loadingContainer}>
//           <ActivityIndicator size="large" color={colors.primaryDark} />
//         </View>
//       ) : (
//         <FlatList
//           data={doctors}
//           renderItem={renderDoctorCard}
//           keyExtractor={(item) => item._id}
//           contentContainerStyle={styles.listContainer}
//           showsVerticalScrollIndicator={false}
//           onEndReached={() => {
//             if (pagination && pagination.currentPage < pagination.totalPages) {
//               dispatch(setFilters({ page: pagination.currentPage + 1 }));
//             }
//           }}
//           onEndReachedThreshold={0.5}
//         />
//       )}
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: colors.background,
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: 16,
//     paddingVertical: 16,
//   },
//   headerTitle: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: colors.textPrimary,
//     fontFamily: 'Poppins_600SemiBold',
//   },
//   searchContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: colors.white,
//     marginHorizontal: 16,
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//     borderRadius: 12,
//     marginBottom: 16,
//   },
//   searchInput: {
//     flex: 1,
//     marginLeft: 8,
//     fontSize: 14,
//     color: colors.textPrimary,
//     fontFamily: 'Poppins_400Regular',
//   },
//   filterRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: 16,
//     marginBottom: 16,
//   },
//   locationContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   locationText: {
//     fontSize: 16,
//     color: colors.textPrimary,
//     fontFamily: 'Poppins_500Medium',
//     marginLeft: 4,
//   },
//   filterButton: {
//     padding: 8,
//   },
//   listContainer: {
//     paddingHorizontal: 16,
//     paddingBottom: 16,
//   },
//   doctorCard: {
//     flexDirection: 'row',
//     backgroundColor: colors.white,
//     borderRadius: 12,
//     padding: 12,
//     marginBottom: 16,
//     borderWidth: 1,
//     borderColor: '#E5E7EB',
//   },
//   doctorImage: {
//     width: 100,
//     height: 'auto',
//     borderRadius: 8,
//     backgroundColor: '#E3F2FD',
//   },
//   doctorInfo: {
//     flex: 1,
//     marginLeft: 12,
//   },
//   doctorHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'flex-start',
//     marginBottom: 8,
//   },
//   doctorNameContainer: {
//     flex: 1,
//   },
//   doctorName: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: colors.textPrimary,
//     fontFamily: 'Poppins_600SemiBold',
//     marginBottom: 4,
//   },
//   doctorSpecialty: {
//     fontSize: 14,
//     color: colors.textSecondary,
//     fontFamily: 'Poppins_400Regular',
//   },
//   seeMoreButton: {
//     backgroundColor: colors.primaryDark,
//     paddingHorizontal: 16,
//     paddingVertical: 8,
//     borderRadius: 8,
//   },
//   seeMoreText: {
//     color: colors.white,
//     textAlign: 'center',
//     fontSize: 12,
//     fontWeight: '600',
//     fontFamily: 'Poppins_600SemiBold',
//   },
//   hospitalInfo: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 8,
//   },
//   hospitalText: {
//     fontSize: 13,
//     color: colors.textSecondary,
//     fontFamily: 'Poppins_400Regular',
//     marginLeft: 4,
//     flex: 1,
//   },
//   availabilityContainer: {
//     flexDirection: '',
//     alignItems: 'start',
//   },

//   availabilityLabel: {
//     fontSize: 12,
//     color: colors.textSecondary,
//     fontFamily: 'Poppins_400Regular',
//   },
//   availabilityTime: {
//     fontSize: 12,
//     color: '#10B981',
//     fontFamily: 'Poppins_500Medium',
//     marginLeft: 4,
//   },
//   seeMoreContainer: {
//     marginTop: 8,
//   },
//   loadingContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });

// export default DoctorListScreen;

// FILE: src/screens/doctor/DoctorListScreen.jsx

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import { fetchDoctors, setFilters } from '../../store/slices/doctorSlice';
import { colors } from '../../styles/colors';

// ── Helper: get today's availability slot from doctor.availability []
const getTodayAvailability = (availability = []) => {
  if (!availability || availability.length === 0) return null;

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = dayNames[new Date().getDay()];

  const slot = availability.find((s) => s.day === today);
  if (slot) return `${slot.startTime} - ${slot.endTime}`;
  return null;
};

// ── Helper: availability status badge color
const statusColor = {
  available: colors.success || '#16A34A',
  busy: '#D97706',
  unavailable: '#DC2626',
};

const DoctorListScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { doctors, isLoading, filters, pagination } = useSelector((state) => state.doctor);

  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    dispatch(fetchDoctors(filters));
  }, [filters]);

  const handleSearch = () => {
    dispatch(setFilters({ search: searchQuery, page: 1 }));
  };

  const renderDoctorCard = ({ item }) => {
    const todaySlot = getTodayAvailability(item.availability);
    const city = item.hospitalAddress?.city;
    const state = item.hospitalAddress?.state;
    const locationText = [city, state].filter(Boolean).join(', ') || item.hospitalName;

    return (
      <TouchableOpacity
        style={styles.doctorCard}
        onPress={() => navigation.navigate('DoctorDetail', { doctorId: item._id })}
        activeOpacity={0.85}>
        {/* Photo */}
        <Image
          source={{
            uri: item.profilePhoto || 'https://via.placeholder.com/80',
          }}
          style={styles.doctorImage}
        />

        <View style={styles.doctorInfo}>
          {/* Name + Status */}
          <View style={styles.doctorHeader}>
            <View style={styles.doctorNameContainer}>
              <Text style={styles.doctorName} numberOfLines={1}>
                {item.fullname}
              </Text>
              <Text style={styles.doctorSpecialty}>{item.specialty}</Text>
              <Text style={styles.qualification} numberOfLines={1}>
                {item.qualification}
              </Text>
            </View>
            {/* Availability status dot */}
            <View
              style={[
                styles.statusDot,
                { backgroundColor: statusColor[item.availabilityStatus] || '#9CA3AF' },
              ]}
            />
          </View>

          {/* Hospital + City */}
          <View style={styles.hospitalInfo}>
            <Ionicons name="business-outline" size={14} color={colors.textSecondary} />
            <Text style={styles.hospitalText} numberOfLines={1}>
              {item.hospitalName}
            </Text>
          </View>

          <View style={styles.hospitalInfo}>
            <Ionicons name="location-outline" size={14} color={colors.textSecondary} />
            <Text style={styles.hospitalText}>{locationText}</Text>
          </View>

          {/* Experience + Fee */}
          <View style={styles.metaRow}>
            {item.experience > 0 && (
              <View style={styles.metaChip}>
                <Ionicons name="time-outline" size={12} color={colors.primaryDark} />
                <Text style={styles.metaText}>{item.experience}+ yrs</Text>
              </View>
            )}
            {item.consultationFee > 0 && (
              <View style={styles.metaChip}>
                <Ionicons name="cash-outline" size={12} color={colors.primaryDark} />
                <Text style={styles.metaText}>₹{item.consultationFee}</Text>
              </View>
            )}
            {item.rating > 0 && (
              <View style={styles.metaChip}>
                <Ionicons name="star" size={12} color="#FFA500" />
                <Text style={styles.metaText}>{item.rating}</Text>
              </View>
            )}
          </View>

          {/* Today's availability — from real DB field */}
          <View style={styles.availabilityContainer}>
            <Text style={styles.availabilityLabel}>Today: </Text>
            <Text style={styles.availabilityTime}>
              {todaySlot ||
                (item.availabilityStatus === 'available' ? 'Available' : 'Not available today')}
            </Text>
          </View>

          {/* See More */}
          <TouchableOpacity
            style={styles.seeMoreButton}
            onPress={() => navigation.navigate('DoctorDetail', { doctorId: item._id })}>
            <Text style={styles.seeMoreText}>See More</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="medkit-outline" size={48} color={colors.textSecondary} />
      <Text style={styles.emptyText}>No doctors found</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Doctors</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Ionicons
          name="search-outline"
          size={18}
          color={colors.textSecondary}
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search doctors, specialties..."
          placeholderTextColor={colors.textSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity
            onPress={() => {
              setSearchQuery('');
              dispatch(setFilters({ search: '', page: 1 }));
            }}>
            <Ionicons name="close-circle" size={18} color={colors.textSecondary} />
          </TouchableOpacity>
        )}
      </View>

      {/* List */}
      {isLoading && doctors.length === 0 ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primaryDark} />
        </View>
      ) : (
        <FlatList
          data={doctors}
          keyExtractor={(item) => item._id}
          renderItem={renderDoctorCard}
          ListEmptyComponent={renderEmpty}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          onEndReached={() => {
            if (pagination?.currentPage < pagination?.totalPages) {
              dispatch(setFilters({ page: (filters.page || 1) + 1 }));
            }
          }}
          onEndReachedThreshold={0.4}
          ListFooterComponent={
            isLoading && doctors.length > 0 ? (
              <ActivityIndicator
                size="small"
                color={colors.primaryDark}
                style={{ marginVertical: 16 }}
              />
            ) : null
          }
        />
      )}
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
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
    fontFamily: 'Poppins_600SemiBold',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: colors.textPrimary,
    fontFamily: 'Poppins_400Regular',
    paddingVertical: 0,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  doctorCard: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  doctorImage: {
    width: 80,
    height: 100,
    borderRadius: 10,
    backgroundColor: '#E3F2FD',
    flexShrink: 0,
  },
  doctorInfo: {
    flex: 1,
    marginLeft: 12,
  },
  doctorHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  doctorNameContainer: {
    flex: 1,
    marginRight: 8,
  },
  doctorName: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
    fontFamily: 'Poppins_600SemiBold',
  },
  doctorSpecialty: {
    fontSize: 12,
    color: colors.primaryDark,
    fontFamily: 'Poppins_500Medium',
    marginTop: 1,
  },
  qualification: {
    fontSize: 11,
    color: colors.textSecondary,
    fontFamily: 'Poppins_400Regular',
    marginTop: 1,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 4,
    flexShrink: 0,
  },
  hospitalInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
    gap: 4,
  },
  hospitalText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontFamily: 'Poppins_400Regular',
    flex: 1,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 6,
  },
  metaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
    gap: 3,
  },
  metaText: {
    fontSize: 11,
    color: colors.primaryDark,
    fontFamily: 'Poppins_500Medium',
  },
  availabilityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  availabilityLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.textPrimary,
    fontFamily: 'Poppins_500Medium',
  },
  availabilityTime: {
    fontSize: 12,
    color: colors.textSecondary,
    fontFamily: 'Poppins_400Regular',
  },
  seeMoreButton: {
    alignSelf: 'flex-end',
    marginTop: 6,
    paddingHorizontal: 12,
    paddingVertical: 4,
    backgroundColor: colors.primaryDark,
    borderRadius: 6,
  },
  seeMoreText: {
    fontSize: 12,
    color: colors.white,
    fontFamily: 'Poppins_500Medium',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingTop: 80,
    gap: 12,
  },
  emptyText: {
    fontSize: 15,
    color: colors.textSecondary,
    fontFamily: 'Poppins_400Regular',
  },
});

export default DoctorListScreen;
