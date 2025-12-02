import React, { useState } from 'react';
import { 
  View, Text, StyleSheet, Image, TouchableOpacity, FlatList, 
  ImageBackground, Dimensions, Modal, ScrollView, Animated 
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import MapView, { Marker } from 'react-native-maps';

const { width } = Dimensions.get('window');


// Extract coordinates from ANY Google Maps link
const extractCoords = (url) => {
  try {
    // Format 1 → @lat,long
    let regex1 = /@(-?\d+\.\d+),(-?\d+\.\d+)/;
    let match1 = url.match(regex1);
    if (match1) {
      return {
        latitude: parseFloat(match1[1]),
        longitude: parseFloat(match1[2]),
      };
    }

    // Format 2 → !3dLAT!4dLONG
    let regex2 = /!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/;
    let match2 = url.match(regex2);
    if (match2) {
      return {
        latitude: parseFloat(match2[1]),
        longitude: parseFloat(match2[2]),
      };
    }

    // Format 3 → /place/LAT,LONG/
    let regex3 = /place\/(-?\d+\.\d+),(-?\d+\.\d+)/;
    let match3 = url.match(regex3);
    if (match3) {
      return {
        latitude: parseFloat(match3[1]),
        longitude: parseFloat(match3[2]),
      };
    }

    return null;
  } catch (err) {
    return null;
  }
};


export default function CompanyScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const slideAnim = useState(new Animated.Value(800))[0];

  const [mapModalVisible, setMapModalVisible] = useState(false);
  const [selectedBranchCoords, setSelectedBranchCoords] = useState(null);
  const [selectedBranchName, setSelectedBranchName] = useState("");

  const branches = [
    {
      id: '1',
      name: 'Nungwi Branch',
      background: require('../../assets/nungwi.png'),
      location: 'Beachfront Location',
      mapUrl: "https://www.google.com/maps/place/-5.727602,39.295090/data=!4m6!3m5!1s0!7e2!8m2!3d-5.727602!4d39.295089999999995?utm_source=mstt_1&entry=gps&coh=192189&g_ep=CAESBjI1LjguMRgAIJ6dCip1LDk0MjMxNzk5LDk0MjQyNTQxLDk0MjIzMjk5LDk0MjE2NDEzLDk0MjEyNDk2LDk0MjA3Mzk0LDk0MjA3NTA2LDk0MjA4NTA2LDk0MjE3NTIzLDk0MjE4NjUzLDk0MjI5ODM5LDQ3MDg0MzkzLDk0MjEzMjAwQgJUWg%3D%3D", // replace later
    },
    {
      id: '2',
      name: 'Forodhani Branch',
      background: require('../../assets/forodhani.png'),
      location: 'Historic Park Area',
      mapUrl: "https://www.google.com/maps/place/6%C2%B009'41.6%22S+39%C2%B011'17.3%22E/@-6.161565,39.18815,17z/data=!3m1!4b1!4m4!3m3!8m2!3d-6.161565!4d39.18815?entry=ttu&g_ep=EgoyMDI1MTExMi4wIKXMDSoASAFQAw%3D%3D", // replace later
    },
    {
      id: '3',
      name: 'Abeid Amani International Airport',
      background: require('../../assets/airport.png'),
      location: 'International Terminal',
      mapUrl:
        'https://www.google.com/maps/place//@-6.1997249,39.310245,14z/data=!3m1!4b1?entry=ttu&g_ep=EgoyMDI1MTExMi4wIKXMDSoASAFQAw%3D%3D',
    },
    {
      id: '4',
      name: 'Paje Branch',
      background: require('../../assets/paje.png'),
      location: 'Ocean View',
      mapUrl: "google.com/maps/place/Jambiani+Rd,+Paje/data=!4m6!3m5!1s0x185d3da153af82d1:0x8ae6853e9b229bfa!7e2!8m2!3d-6.2698528!4d39.5326038?utm_source=mstt_1&entry=gps&coh=192189&g_ep=CAESBjI1LjYuMRgAIIgnKmwsOTQyNDI1OTgsOTQyMjMyOTksOTQyMTY0MTMsOTQyMTI0OTYsOTQyMDczOTQsOTQyMDc1MDYsOTQyMDg1MDYsOTQyMTc1MjMsOTQyMTg2NTMsOTQyMjk4MzksNDcwODQzOTMsOTQyMTMyMDBCAlRa", // replace later
    },
  ];

  const openModal = () => {
    setModalVisible(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const closeModal = () => {
    Animated.timing(slideAnim, {
      toValue: 800,
      duration: 250,
      useNativeDriver: true,
    }).start(() => setModalVisible(false));
  };

  const openMap = (branch) => {
    const coords = extractCoords(branch.mapUrl);

    if (!coords) {
      alert(
        "This branch does not have a valid Google Maps link yet. Replace the sample link with a real one."
      );
      return;
    }

    setSelectedBranchName(branch.name);
    setSelectedBranchCoords(coords);
    setMapModalVisible(true);
  };

  return (
    <View style={styles.container}>

      {/* ======================= MAP MODAL ======================= */}
      <Modal visible={mapModalVisible} animationType="slide">
        <View style={{ flex: 1 }}>
          {selectedBranchCoords && (
            <MapView
              style={{ flex: 1 }}
              initialRegion={{
                latitude: selectedBranchCoords.latitude,
                longitude: selectedBranchCoords.longitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              }}
            >
              <Marker
                coordinate={selectedBranchCoords}
                title={selectedBranchName}
              />
            </MapView>
          )}

          <TouchableOpacity
            style={styles.closeMapButton}
            onPress={() => setMapModalVisible(false)}
          >
            <Text style={styles.closeMapText}>Close Map</Text>
          </TouchableOpacity>
        </View>
      </Modal>

      {/* ======================= ABOUT MODAL ====================== */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="none"
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <Animated.View style={[styles.modalContent, { transform: [{ translateY: slideAnim }] }]}>
            <TouchableOpacity style={styles.closeFloating} onPress={closeModal}>
              <Icon name="close" size={26} color="#fff" />
            </TouchableOpacity>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.modalTitle}>About Our Company</Text>

              <Text style={styles.modalText}>
                Al Bashash Bureau de Change is licensed by the Bank of Tanzania 
                to carry on the business of exchanging foreign currencies.
              </Text>

              <Text style={styles.modalText}>
                Registered under BPRA number Z0000214585.
              </Text>

              <Text style={styles.modalText}>
                Main head office located at Abeid Amani Karume International Airport, Terminal 2.
              </Text>

              <Text style={styles.modalText}>
                Operating since 2014 with branches across Zanzibar.
              </Text>

              <Text style={styles.modalText}>
                Serving both individuals and corporate clients with over 30+ currencies.
              </Text>

              <Text style={styles.modalText}>We always make your life easier.</Text>

              <Text style={styles.modalSectionHeader}>📍 Branches</Text>
              {branches.map((b) => (
                <Text key={b.id} style={styles.modalListItem}>• {b.name}</Text>
              ))}

              <Text style={styles.modalSectionHeader}>📞 Contact Information</Text>

              <View style={styles.infoRow}>
                <Icon name="call-outline" size={22} color="#fff" />
                <Text style={styles.infoText}>+255 712 000 555</Text>
              </View>

              <View style={styles.infoRow}>
                <Icon name="mail-outline" size={22} color="#fff" />
                <Text style={styles.infoText}>info@albashash.co.tz</Text>
              </View>

              <View style={styles.infoRow}>
                <Icon name="location-outline" size={22} color="#fff" />
                <Text style={styles.infoText}>AAK International Airport, Terminal 2</Text>
              </View>
            </ScrollView>
          </Animated.View>
        </View>
      </Modal>

      {/* ======================= HEADER ========================== */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Image
            source={require('../../assets/albashash logo.jpg')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
        <View style={styles.headerDecoration} />
      </View>

      {/* ======================= CONTENT ========================= */}
      <View style={styles.content}>
        <TouchableOpacity style={styles.aboutButton} onPress={openModal}>
          <Text style={styles.aboutText}>About Our Company</Text>
          <View style={styles.arrowIcon}>
            <Text style={styles.arrow}>→</Text>
          </View>
        </TouchableOpacity>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Our Branches</Text>
          <Text style={styles.sectionSubtitle}>Visit us at these premium locations</Text>
        </View>

        <FlatList
          data={branches}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => (
            <TouchableOpacity activeOpacity={0.9} onPress={() => openMap(item)}>
              <ImageBackground
                source={item.background}
                style={[styles.branchItem, index === branches.length - 1 && styles.lastItem]}
                resizeMode="cover"
                imageStyle={styles.backgroundImage}
              >
                <View style={styles.gradientOverlay} />
                <View style={styles.branchContent}>
                  <View style={styles.branchHeader}>
                    <View style={styles.branchIndicator}>
                      <View style={styles.branchDot} />
                      <Text style={styles.branchLocation}>{item.location}</Text>
                    </View>
                    <View style={styles.chevron}>
                      <Text style={styles.chevronText}>›</Text>
                    </View>
                  </View>
                  <Text style={styles.branchText}>{item.name}</Text>
                </View>
              </ImageBackground>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.listContent}
        />
      </View>
    </View>
  );
}

/* ======================= STYLES =============================== */

const BRAND_RED = '#E50914';
const BRAND_RED_LIGHT = '#FF5252';
const DARK_GREY = '#201f1fff';
const LIGHT_GREY = '#ffffff';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: LIGHT_GREY },

  /** MAP CLOSE BUTTON **/
  closeMapButton: {
    backgroundColor: BRAND_RED,
    padding: 15,
    alignItems: "center",
  },
  closeMapText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
  },

  /* =============== MODAL =============== */
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: DARK_GREY,
    padding: 20,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    maxHeight: '88%',
  },
  closeFloating: {
    position: 'absolute',
    top: 15,
    right: 20,
    zIndex: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 10,
    borderRadius: 30,
  },

  modalTitle: {
    fontSize: 26,
    fontFamily: 'Poppins_800ExtraBold',
    color: '#fff',
    marginBottom: 15,
    marginTop: 40,
  },
  modalText: {
    fontSize: 15,
    fontFamily: 'Poppins_400Regular',
    color: 'rgba(255,255,255,0.85)',
    lineHeight: 22,
    marginBottom: 14,
  },
  modalSectionHeader: {
    marginTop: 20,
    fontSize: 19,
    fontFamily: 'Poppins_700Bold',
    color: BRAND_RED,
    marginBottom: 8,
  },
  modalListItem: {
    fontSize: 15,
    fontFamily: 'Poppins_400Regular',
    color: '#fff',
    marginVertical: 4,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  infoText: {
    fontSize: 15,
    fontFamily: 'Poppins_400Regular',
    color: '#fff',
    marginLeft: 10,
  },

  /* HEADER */
  header: {
    height: 240,
    backgroundColor: LIGHT_GREY,
    position: 'relative',
  },
  logoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    zIndex: 2,
  },
  logo: { width: '100%', height: '70%', maxWidth: 260 },
  headerDecoration: {
    position: 'absolute',
    bottom: -30,
    left: 0,
    right: 0,
    height: 60,
    backgroundColor: DARK_GREY,
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    elevation: 10,
  },

  /* CONTENT */
  content: {
    flex: 1,
    backgroundColor: DARK_GREY,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingHorizontal: 20,
    paddingTop: 40,
    marginTop: -40,
  },

  aboutButton: {
    backgroundColor: BRAND_RED,
    paddingVertical: 15,
    paddingHorizontal: 24,
    borderRadius: 20,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: BRAND_RED_LIGHT,
  },
  aboutText: {
    color: '#fff',
    fontSize: 17,
    fontFamily: 'Poppins_600SemiBold',
  },

  arrowIcon: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrow: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Poppins_700Bold',
  },

  sectionHeader: { marginBottom: 25 },
  sectionTitle: {
    fontSize: 23,
    fontFamily: 'Poppins_800ExtraBold',
    color: '#fff',
    marginBottom: -7,
  },
  sectionSubtitle: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: 'rgba(255,255,255,0.7)',
  },

  listContent: { paddingBottom: 50 },

  /* CARDS */
  branchItem: {
    height: 140,
    borderRadius: 20,
    marginBottom: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  backgroundImage: { borderRadius: 20 },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  branchContent: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 20,
  },
  branchHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  branchIndicator: { flexDirection: 'row', alignItems: 'center' },
  branchDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: BRAND_RED, marginRight: 8 },
  branchLocation: {
    fontSize: 12,
    fontFamily: 'Poppins_700Bold',
    color: 'rgba(255,255,255,0.9)',
  },
  chevron: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chevronText: { color: '#fff', fontSize: 16, fontFamily: 'Poppins_700Bold' },

  branchText: {
    fontSize: 20,
    fontFamily: 'Poppins_700Bold',
    color: '#fff',
    marginTop: 8,
  },
  lastItem: { marginBottom: 0 },
});
