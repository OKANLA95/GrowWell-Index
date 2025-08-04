import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Speech from 'expo-speech';
import { useRouter } from 'expo-router';

const tips = [
  { text: 'Eat the Rainbow! Try fruits of all colors.', emoji: '🌈' },
  { text: 'Milk makes you strong! Drink up!', emoji: '🥛' },
  { text: 'An apple a day keeps the doctor away!', emoji: '🍎' },
  { text: 'Fish helps your brain grow smart!', emoji: '🐟' },
  { text: 'Water is best — better than soda!', emoji: '💧' },
  { text: 'Snack smart — fruits instead of candy!', emoji: '🥕' },
  { text: 'Good food + sleep = Super Kid!', emoji: '😴' },
  { text: 'Brown rice and oats give you power!', emoji: '🌾' },
  { text: 'Eggs and beans build strong muscles!', emoji: '🥚' },
  { text: 'Bananas are natural energy!', emoji: '🍌' },
];

const screenWidth = Dimensions.get('window').width;

export default function TipsScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [muteVoice, setMuteVoice] = useState(false);
  const router = useRouter();

  useEffect(() => {
    loadSettings();
    speakTip(tips[0].text);
  }, []);

  const loadSettings = async () => {
    const dark = await AsyncStorage.getItem('kid_dark');
    const mute = await AsyncStorage.getItem('kid_mute');
    setDarkMode(dark === 'true');
    setMuteVoice(mute === 'true');
  };

  const speakTip = (text) => {
    if (muteVoice) return;
    Speech.stop();
    Speech.speak(text, {
      language: 'en-US',
      rate: 0.9,
    });
  };

  const handleNext = () => {
    const next = (currentIndex + 1) % tips.length;
    setCurrentIndex(next);
    speakTip(tips[next].text);
  };

  const handleRepeat = () => {
    speakTip(tips[currentIndex].text);
  };

  return (
    <ScrollView contentContainerStyle={[styles.container, darkMode && styles.darkContainer]}>
      <Text style={[styles.header, darkMode && styles.darkText]}>🍽 Nutrition Tips</Text>

      <View style={[styles.card, darkMode && styles.darkCard]}>
        <Text style={styles.emoji}>{tips[currentIndex].emoji}</Text>
        <Text style={[styles.tipText, darkMode && styles.darkText]}>
          {tips[currentIndex].text}
        </Text>
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity onPress={handleRepeat} style={styles.iconBtn}>
          <Text style={styles.icon}>🔁</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleNext} style={styles.iconBtn}>
          <Text style={styles.icon}>➡️</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/kid')} style={styles.iconBtn}>
          <Text style={styles.icon}>🏠</Text>
        </TouchableOpacity>
      </View>

      <Text style={[styles.pageIndicator, darkMode && styles.darkText]}>
        Tip {currentIndex + 1} of {tips.length}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fef9f1',
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  darkContainer: {
    backgroundColor: '#1e1e1e',
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#4CAF50',
  },
  darkText: {
    color: '#fff',
  },
  card: {
    backgroundColor: '#fff7e6',
    borderRadius: 16,
    padding: 30,
    width: screenWidth * 0.9,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
  },
  darkCard: {
    backgroundColor: '#333',
  },
  emoji: {
    fontSize: 48,
    marginBottom: 10,
  },
  tipText: {
    fontSize: 20,
    fontWeight: '500',
    textAlign: 'center',
    color: '#333',
  },
  buttons: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 20,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  iconBtn: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 50,
    elevation: 3,
  },
  icon: {
    fontSize: 24,
  },
  pageIndicator: {
    marginTop: 15,
    fontSize: 14,
    fontStyle: 'italic',
  },
});
