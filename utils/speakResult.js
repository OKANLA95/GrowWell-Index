import * as Speech from 'expo-speech';

const translations = {
  English: {
    normal: 'Normal',
    high: 'High',
    low: 'Low',
    message: {
      safe: 'This product is safe to consume regularly.',
      caution: 'Consume this product with caution.',
      avoid: 'This product should be avoided.',
    }
  },
  Twi: {
    normal: 'ɛyɛ papa',
    high: 'sɛe',
    low: 'nsesa',
    message: {
      safe: 'Ɛyɛ papa, wo betumi de no didi daa.',
      caution: 'Fa no nyinaa mu n’akɔnnɔ.',
      avoid: 'Ɛnsɛ sɛ wode yɛ aduan.',
    }
  },
  Dagbanli: {
    normal: 'Shiŋ guma',
    high: 'Sahari',
    low: 'Kobga',
    message: {
      safe: 'A yiɛri yɔr nyaa bɔhira.',
      caution: 'Biɛhi nɔ yuli.',
      avoid: 'Ka a nɔ yiɛri kɔbga.',
    }
  }
};

// Map app language choice to supported speech engine locales
const voiceLanguages = {
  English: 'en-US',
  Twi: 'en-US',        // Twi fallback (consider using pre-recorded audio for better accuracy)
  Dagbanli: 'en-US'     // Same as above
};

export function speakNutritionResult(data, language = 'English') {
  const t = translations[language] || translations.English;
  const speechLang = voiceLanguages[language] || 'en-US';

  let resultText = `${language === 'English' ? 'Here is the nutritional analysis:' : ''}\n`;

  Object.entries(data.components).forEach(([name, status]) => {
    const normalizedStatus = status.toLowerCase();
    const translation = t[normalizedStatus] || status;
    resultText += `${name}: ${translation}\n`;
  });

  const adviceKey = data.advice?.toLowerCase();
  const adviceMessage = t.message[adviceKey] || '';

  resultText += `\n${language === 'English' ? 'Advice:' : ''} ${adviceMessage}`;

  Speech.speak(resultText, {
    language: speechLang,
    rate: 0.95,
    pitch: 1,
  });
}
