import * as Speech from 'expo-speech';

export const speak = (text, lang = 'en') => {
  const languageMap = {
    en: 'en-US',
    twi: 'ak-GH',
    dag: 'dag-GH',
  };

  Speech.speak(text, {
    language: languageMap[lang] || 'en-US',
    rate: 0.95,
    pitch: 1,
  });
};
