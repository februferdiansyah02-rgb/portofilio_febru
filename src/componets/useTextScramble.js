import { useState, useCallback } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789=#&@%';

export const useTextScramble = (finalText) => {
  const [displayText, setDisplayText] = useState(finalText);
  const [previousText, setPreviousText] = useState(finalText);

  if (finalText !== previousText) {
    setPreviousText(finalText);
    setDisplayText(finalText);
  }

  const triggerScramble = useCallback(() => {
    if (!finalText) return;
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(
        finalText
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration) return finalText[index];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('')
      );

      iteration += 1 / 2;
      if (iteration >= finalText.length) {
        clearInterval(interval);
        setDisplayText(finalText);
      }
    }, 28);
  }, [finalText]);

  return { displayText, triggerScramble };
};