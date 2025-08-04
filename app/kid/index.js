import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';

export default function KidModeScreen() {
  const router = useRouter();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const loadPrefs = async () => {
      const storedDark = await AsyncStorage.getItem('kid_dark');
      if (storedDark !== null) setDarkMode(storedDark === 'true');
    };
    loadPrefs();
  }, []);

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        darkMode && styles.darkContainer,
      ]}
    >
      <Text style={[styles.title, darkMode && styles.darkText]}>
        👧 Welcome to Kid Mode!
      </Text>
      <Text style={[styles.subtitle, darkMode && styles.darkText]}>
        Fun games and healthy food tips just for you!
      </Text>

      <TouchableOpacity
        style={[styles.card, { backgroundColor: '#FFD700' }]}
        onPress={() => router.push('/kid/game')}
      >
        <Image
          source={require('../../assets/images/game.png')}
          style={styles.icon}
        />
        <Text style={styles.cardText}>🎮 Play Nutrition Game</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.card, { backgroundColor: '#98FB98' }]}
        onPress={() => router.push('/kid/tips')}
      >
        <Image
          source={require('../../assets/images/tips.png')}
          style={styles.icon}
        />
        <Text style={styles.cardText}>💡 Nutrition Tips</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.card, { backgroundColor: '#87CEFA' }]}
        onPress={() => router.push('/kid/story')}
      >
        <Image
          source={require('../../assets/images/story.png')}
          style={styles.icon}
        />
        <Text style={styles.cardText}>📚 Story Mode</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.card, { backgroundColor: '#FFB6C1' }]}
        onPress={() => router.push('/kid/settings')}
      >
        <Image
          source={require('../../assets/images/settings.png')}
          style={styles.icon}
        />
        <Text style={styles.cardText}>⚙️ Settings</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#FFF8DC',
  },
  darkContainer: {
    backgroundColor: '#222',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#FF69B4',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
    color: '#444',
  },
  darkText: {
    color: '#fff',
  },
  card: {
    width: '90%',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    flexDirection: 'row',
    gap: 16,
  },
  icon: {
    width: 50,
    height: 50,
  },
  cardText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
