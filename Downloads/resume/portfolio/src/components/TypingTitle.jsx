import React, { useState, useEffect } from 'react';

const TITLES = [
  "Fullstack Developer",
  "Frontend Engineer",
  "React & Node Developer",
  "Computer Science Graduate"
];

export default function TypingTitle() {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [text, setText] = useState("");
  const [speed, setSpeed] = useState(100);

  useEffect(() => {
    if (subIndex === TITLES[index].length + 1 && !reverse) {
      setSpeed(2000); // Wait before starting to erase
      setReverse(true);
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % TITLES.length);
      setSpeed(500); // Wait before typing next word
      return;
    }

    const timeout = setTimeout(() => {
      setText(TITLES[index].substring(0, subIndex));
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
      setSpeed(reverse ? 50 : 100); // Speed up erasing
    }, speed);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, speed]);

  return (
    <span className="cursor-blink min-h-[1.5em] inline-block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 font-mono text-lg md:text-2xl font-bold uppercase tracking-wider">
      {text}
    </span>
  );
}
