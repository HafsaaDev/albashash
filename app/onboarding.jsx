import React, { useRef, useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Dimensions } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

const slides = [
  {
    key: '1',
    title: 'Exchange Rates Info',
    description: 'Check the latest currency exchange rates anytime, anywhere.',
  },
  {
    key: '2',
    title: 'Currency Calculator',
    description: 'Quickly calculate from any currency to another, accurately.',
  },
  {
    key: '3',
    title: 'Branch Locator',
    description: 'Find the nearest branch convenient for your service.',
  },
];

export default function Onboarding() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const router = useRouter();
  const flatListRef = useRef();

  useEffect(() => {
    checkFirstTime();
  }, []);

  const checkFirstTime = async () => {
    const isFirstTime = await AsyncStorage.getItem('alreadyLaunched');
    if (isFirstTime) {
      router.replace('/home'); // skip onboarding if already launched
    }
  };

  const handleNext = async () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current.scrollToIndex({ index: currentIndex + 1 });
    } else {
      await AsyncStorage.setItem('alreadyLaunched', 'true');
      router.replace('/home'); // done → go to BottomTab
    }
  };

  const handleSkip = async () => {
    await AsyncStorage.setItem('alreadyLaunched', 'true');
    router.replace('/home'); // skip directly → go to BottomTab
  };

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.key}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>
        )}
      />

      {/* Page indicator dots */}
      <View style={styles.dotsContainer}>
        {slides.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              { opacity: index === currentIndex ? 1 : 0.3, width: index === currentIndex ? 12 : 8 },
            ]}
          />
        ))}
      </View>

      {/* Buttons */}
      <View style={styles.footer}>
        <TouchableOpacity onPress={handleSkip}>
          <Text style={styles.skip}>Skip</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleNext}>
          <Text style={styles.next}>{currentIndex === slides.length - 1 ? 'Done' : 'Next'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingVertical: 40 },
  slide: { justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },
  title: { fontSize: 28, fontWeight: '700', textAlign: 'center', marginBottom: 20 },
  description: { fontSize: 18, textAlign: 'center', color: '#555' },
  footer: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 30, marginTop: 30 },
  skip: { fontSize: 16, color: '#999' },
  next: { fontSize: 16, color: '#0066cc', fontWeight: '600' },
  dotsContainer: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  dot: { height: 8, borderRadius: 4, backgroundColor: '#0066cc', marginHorizontal: 5 },
});
