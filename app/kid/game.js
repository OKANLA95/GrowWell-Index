import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Vibration,
  Modal,
} from 'react-native';
import { Audio } from 'expo-av';
import ConfettiCannon from 'react-native-confetti-cannon';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

const questions = [
  { food: '🍎 Apple', isHealthy: true },
  { food: '🍩 Donut', isHealthy: false },
  { food: '🥦 Broccoli', isHealthy: true },
  { food: '🍟 French Fries', isHealthy: false },
  { food: '🍌 Banana', isHealthy: true },
];

const translations = {
  English: {
    title: '🎮 Healthy or Not?',
    healthy: 'Healthy ✅',
    unhealthy: 'Not Healthy ❌',
    correct: '✅ Great job!',
    wrong: '❌ Oops! Try again!',
    final: (score) => `🎉 Game Over! You scored ${score}!`,
    replay: '🔁 Replay',
    home: '🏠 Home',
  },
  Twi: {
    title: '🎮 Yɛ ho yie anaa?',
    healthy: 'Yɛ ho yie ✅',
    unhealthy: 'Ɖnyɛ yie ❌',
    correct: '✅ Woyɛ ade!',
    wrong: '❌ Sɔ bio!',
    final: (score) => `🎉 ƈwiee! Wo nyae ${score}!`,
    replay: '🔁 Sɔ bio',
    home: '🏠 Fi',
  },
  Dagbanli: {
    title: '🎮 Nye yɛ kaŋ?',
    healthy: 'Kaŋ pa ✅',
    unhealthy: 'Kaŋ mala ❌',
    correct: '✅ Nye kaŋ!',
    wrong: '❌ Sɔ kaŋ!',
    final: (score) => `🎉 Game fini! Nya score ${score}!`,
    replay: '🔁 Sɔ bahi',
    home: '🏠 Zugu',
  },
};

export default function GameScreen() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [progress] = useState(new Animated.Value(0));
  const [language, setLanguage] = useState('English');
  const [showEnd, setShowEnd] = useState(false);
  const [highScore, setHighScore] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const confettiRef = useRef(null);
  const router = useRouter();

  const correctSound = useRef(new Audio.Sound());
  const wrongSound = useRef(new Audio.Sound());

  useEffect(() => {
    loadSounds();
    loadHighScore();
    return () => {
      correctSound.current.unloadAsync();
      wrongSound.current.unloadAsync();
    };
  }, []);

  const loadHighScore = async () => {
    const stored = await AsyncStorage.getItem('highScore');
    if (stored) setHighScore(parseInt(stored));
  };

  const loadSounds = async () => {
    await correctSound.current.loadAsync(require('../../assets/sounds/correct.mp3'));
    await wrongSound.current.loadAsync(require('../../assets/sounds/wrong.mp3'));
  };

  const playSound = async (soundRef) => {
    try {
      await soundRef.current.replayAsync();
    } catch (error) {
      console.log('Sound error', error);
    }
  };

  const animateProgress = () => {
    Animated.timing(progress, {
      toValue: (index + 1) / questions.length,
      duration: 500,
      useNativeDriver: false,
    }).start();
  };

  const handleAnswer = async (choice) => {
    const isCorrect = choice === questions[index].isHealthy;
    if (isCorrect) {
      setScore(score + 1);
      setFeedback(translations[language].correct);
      playSound(correctSound);
    } else {
      setFeedback(translations[language].wrong);
      Vibration.vibrate(200);
      playSound(wrongSound);
    }

    animateProgress();

    setTimeout(async () => {
      setFeedback('');
      if (index < questions.length - 1) {
        setIndex(index + 1);
      } else {
        const finalScore = score + (isCorrect ? 1 : 0);
        setShowEnd(true);
        confettiRef.current?.start();

        AsyncStorage.setItem('lastScore', finalScore.toString());
        const storedHigh = await AsyncStorage.getItem('highScore');
        const best = storedHigh ? parseInt(storedHigh) : 0;

        if (finalScore > best) {
          AsyncStorage.setItem('highScore', finalScore.toString());
          setHighScore(finalScore);
        }
      }
    }, 1200);
  };

  const progressWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  const stars = Array.from({ length: score }, () => '⭐');
  const labels = translations[language];

  const resetGame = () => {
    setIndex(0);
    setScore(0);
    setShowEnd(false);
    progress.setValue(0);
    setFeedback('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{labels.title}</Text>

      {showEnd ? (
        <>
          <ConfettiCannon count={100} origin={{ x: 200, y: -10 }} fadeOut autoStart={false} ref={confettiRef} />
          <Text style={styles.feedback}>{labels.final(score)}</Text>
          <Text style={styles.highScore}>🏆 High Score: {highScore}</Text>
          <View style={styles.buttons}>
            <TouchableOpacity onPress={resetGame} style={styles.replayBtn}>
              <Text style={styles.buttonText}>{labels.replay}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowModal(true)} style={styles.homeBtn}>
              <Text style={styles.buttonText}>{labels.home}</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <>
          <Text style={styles.food}>{questions[index].food}</Text>
          <View style={styles.buttons}>
            <TouchableOpacity onPress={() => handleAnswer(true)} style={[styles.button, { backgroundColor: '#4CAF50' }]}>
              <Text style={styles.buttonText}>{labels.healthy}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleAnswer(false)} style={[styles.button, { backgroundColor: '#f44336' }]}>
              <Text style={styles.buttonText}>{labels.unhealthy}</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.feedback}>{feedback}</Text>
          <View style={styles.progressContainer}>
            <Animated.View style={[styles.progressBar, { width: progressWidth }]} />
          </View>
          <Text style={styles.stars}>{stars}</Text>
        </>
      )}

      <View style={styles.languageSwitch}>
        {['English', 'Twi', 'Dagbanli'].map((lang) => (
          <TouchableOpacity
            key={lang}
            onPress={() => setLanguage(lang)}
            style={[styles.langBtn, language === lang && styles.langActive]}
          >
            <Text style={styles.langText}>{lang}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Modal transparent={true} visible={showModal} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalText}>Are you sure you want to leave? Your current score will be lost.</Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity onPress={() => setShowModal(false)} style={styles.modalBtnCancel}>
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => router.push('/kid')} style={styles.modalBtnLeave}>
                <Text style={styles.buttonText}>Leave</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#FFF0F5',
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FF69B4',
    marginBottom: 20,
  },
  food: {
    fontSize: 60,
    marginBottom: 30,
  },
  buttons: {
    flexDirection: 'row',
    gap: 20,
    marginTop: 20,
  },
  button: {
    padding: 16,
    borderRadius: 10,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  feedback: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    textAlign: 'center',
    color: '#333',
  },
  progressContainer: {
    height: 20,
    width: '100%',
    backgroundColor: '#ddd',
    borderRadius: 10,
    overflow: 'hidden',
    marginTop: 30,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#4CAF50',
  },
  stars: {
    fontSize: 24,
    marginTop: 15,
  },
  languageSwitch: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 30,
  },
  langBtn: {
    padding: 10,
    backgroundColor: '#eee',
    borderRadius: 8,
  },
  langActive: {
    backgroundColor: '#ffcccb',
  },
  langText: {
    fontWeight: 'bold',
  },
  replayBtn: {
    backgroundColor: '#FFA726',
    padding: 14,
    borderRadius: 10,
    marginRight: 10,
  },
  homeBtn: {
    backgroundColor: '#2196F3',
    padding: 14,
    borderRadius: 10,
  },
  highScore: {
    fontSize: 18,
    marginTop: 10,
    color: '#555',
    fontStyle: 'italic',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '80%',
    alignItems: 'center',
  },
  modalText: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  modalBtnCancel: {
    backgroundColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    flex: 1,
    marginRight: 10,
    alignItems: 'center',
  },
  modalBtnLeave: {
    backgroundColor: '#e53935',
    padding: 10,
    borderRadius: 8,
    flex: 1,
    alignItems: 'center',
  },
});
