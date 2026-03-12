"use client";

import { useEffect, useState } from "react";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({ subsets: ["latin"] });

const phrases = [
  "Hi! My name is Bianca.",
  "Thanks for visiting my website.",
  "As you can see, it is still a work in progress.",
  "Please come back again soon!",
];

export default function Home() {
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIndex];
    const delta = isDeleting ? 50 : 200 - Math.random() * 100;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(current.substring(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);
        if (charIndex + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setText(current.substring(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);
        if (charIndex - 1 === 0) {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % phrases.length);
        }
      }
    }, delta);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, phraseIndex]);
  return (
    <main className={`${montserrat.className} min-h-screen bg-black flex flex-col items-center justify-center max-w-[1280px] mx-auto`}>
      
      {/* Typing animation */}
      <div className="w-full text-center mb-16">
        <h1 className="text-white text-4xl font-bold">
          {text}
          <span className="border-r-2 border-white animate-pulse">&nbsp;</span>
        </h1>
      </div>

      {/* Portfolio grid - hidden for now */}
      {/* 
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 p-3 w-full">
        <div className="bg-black border border-gray-800 w-full h-[400px] p-3 text-white text-3xl text-center">Item 1</div>
        <div className="bg-black border border-gray-800 w-full h-[400px] p-3 text-white text-3xl text-center">Item 2</div>
        <div className="bg-black border border-gray-800 w-full h-[400px] p-3 text-white text-3xl text-center">Item 3</div>
        <div className="bg-black border border-gray-800 w-full h-[400px] p-3 text-white text-3xl text-center">Item 4</div>
        <div className="bg-black border border-gray-800 w-full h-[400px] p-3 text-white text-3xl text-center">Item 5</div>
        <div className="bg-black border border-gray-800 w-full h-[400px] p-3 text-white text-3xl text-center">Item 6</div>
      </div>
      */}

    </main>
  );
}