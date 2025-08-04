import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Speech from 'expo-speech';
import { useRouter } from 'expo-router';

const stories = [
  {
    id: 1,
    title: '🍓 The Fruit Family',
    image: require('../../assets/images/stories/fruit_family.png'),
    texts: {
      English: 'The Fruit Family had a mission — to make every child strong and happy!',
      Twi: 'Fruit Family yɛ adwuma — sɛ wɔbɛyɛ mma no den na anigye!',
      Dagbanli: 'Fruit Family chɛ pam — ka nyɛ bihi nyɛ kpeŋ kɔshɛ ni yuli!',
    },
  },
  {
    id: 2,
    title: '💧 Water Hero',
    image: require('../../assets/images/stories/water_hero.png'),
    texts: {
      English: 'Water Hero saved the day by keeping everyone hydrated and healthy!',
      Twi: 'Nsuo Hero bɛgye da no, na ɔma obiara nsuo pa!',
      Dagbanli: 'Nsuo Hero yɛ chɛri da ka nyɛ bihi pa pam!',
    },
  },
];

export default function StoriesScreen() {
  const [language, setLanguage] = useState('English');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [muteVoice, setMuteVoice] = useState(false);
  const router = useRouter();

  const currentStory = stories[currentIndex];

  useEffect(() => {
    loadSettings();
    speakStory(); // play story on first load
  }, [currentIndex, language]);

  const loadSettings = async () => {
    const dark = await AsyncStorage.getItem('kid_dark');
    const mute = await AsyncStorage.getItem('kid_mute');
    setDarkMode(dark === 'true');
    setMuteVoice(mute === 'true');
  };

  const speakStory = () => {
    if (muteVoice) return;
    Speech.stop();
    Speech.speak(currentStory.texts[language], {
      rate: 0.9,
      language: language === 'English' ? 'en-US' : 'en-GB',
    });
  };

  const stopSpeech = () => Speech.stop();

  const nextStory = () => {
    Speech.stop();
    const next = (currentIndex + 1) % stories.length;
    setCurrentIndex(next);
  };

  return (
    <ScrollView contentContainerStyle={[styles.container, darkMode && styles.darkContainer]}>
      <Text style={[styles.title, darkMode && styles.darkText]}>{currentStory.title}</Text>

      <Image source={currentStory.image} style={styles.image} resizeMode="contain" />

      <Text style={[styles.storyText, darkMode && styles.darkText]}>
        {currentStory.texts[language]}
      </Text>

      <View style={styles.controls}>
        <TouchableOpacity onPress={speakStory} style={styles.button}>
          <Text style={styles.icon}>🔁</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={stopSpeech} style={styles.button}>
          <Text style={styles.icon}>⏸️</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={nextStory} style={styles.button}>
          <Text style={styles.icon}>⏭️</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/kid')} style={styles.button}>
          <Text style={styles.icon}>🏠</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.languageSwitch}>
        {['English', 'Twi', 'Dagbanli'].map((lang) => (
          <TouchableOpacity
            key={lang}
            onPress={() => setLanguage(lang)}
            style={[
              styles.langButton,
              language === lang && styles.langActive,
            ]}
          >
            <Text style={styles.langText}>{lang}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={[styles.pageIndicator, darkMode && styles.darkText]}>
        {currentIndex + 1} of {stories.length}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    alignItems: 'center',
    backgroundColor: '#fffef2',
  },
  darkContainer: {
    backgroundColor: '#222',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ff9800',
    marginBottom: 10,
  },
  image: {
    width: '90%',
    height: 200,
    marginVertical: 20,
  },
  storyText: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: 'center',
    fontStyle: 'italic',
    color: '#333',
  },
  darkText: {
    color: '#fff',
  },
  controls: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 20,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  button: {
    backgroundColor: '#ffe082',
    padding: 12,
    borderRadius: 50,
  },
  icon: {
    fontSize: 22,
  },
  languageSwitch: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
  langButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#eee',
  },
  langActive: {
    backgroundColor: '#ffcc80',
  },
  langText: {
    fontWeight: 'bold',
  },
  pageIndicator: {
    marginTop: 10,
    fontStyle: 'italic',
    fontSize: 14,
  },
});
