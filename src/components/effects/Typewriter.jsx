import { useState, useEffect } from 'react';
const TYPEWRITER_WORDS = [
  'Full-Stack Software Architect',
  'LLM Research & Fine-Tuning',
  'High-Scale Distributed Systems',
  'Autonomous AI Engineer',
  'Expert in Bots & Automation',
  'Web3 & Blockchain Development',
];

export default function Typewriter() {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentWord = TYPEWRITER_WORDS[wordIndex];

    const timeout = setTimeout(
      () => {
        if (!deleting && charIndex < currentWord.length) {
          setCharIndex(charIndex + 1);
        } else if (!deleting && charIndex === currentWord.length) {
          setTimeout(() => setDeleting(true), 2000);
        } else if (deleting && charIndex > 0) {
          setCharIndex(charIndex - 1);
        } else if (deleting && charIndex === 0) {
          setDeleting(false);
          setWordIndex((wordIndex + 1) % TYPEWRITER_WORDS.length);
        }
      },
      deleting ? 40 : 80
    );

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, wordIndex]);

  return (
    <span className="inline-block">
      <span className="gradient-text">{TYPEWRITER_WORDS[wordIndex].slice(0, charIndex)}</span>
      <span className="inline-block w-0.5 h-6 bg-indigo-400 ml-1 animate-pulse align-middle" />
    </span>
  );
}
