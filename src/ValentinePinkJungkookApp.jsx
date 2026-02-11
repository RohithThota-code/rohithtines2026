import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import jkImage from "./assets/j2.jpg";

export default function ValentinePinkJungkookApp() {
  const hearts = Array.from({ length: 20 });
  const kisses = Array.from({ length: 15 });
  const audioRef = useRef(null);
  const [accepted, setAccepted] = useState(false);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });

  const startMusic = () => {
    if (audioRef.current) {
      audioRef.current.play();
    }
  };

  const handleYes = () => {
    setAccepted(true);
  };

  const moveNoButton = () => {
    const randomX = Math.random() * 300 - 150;
    const randomY = Math.random() * 200 - 100;
    setNoPosition({ x: randomX, y: randomY });
  };

  return (
    <div
      onClick={startMusic}
      className="relative min-h-screen overflow-hidden flex items-center justify-center cursor-pointer"
    >
      {/* Background Music (STAYS MOUNTED) */}
      <audio ref={audioRef} loop>
        <source src="/jungkook.mp3" type="audio/mpeg" />
      </audio>

      {accepted ? (
        /* ================= MUAAH SCREEN ================= */
        <motion.div
          className="absolute inset-0 bg-pink-500 flex flex-col items-center justify-center overflow-hidden"
          initial={{ x: 0 }}
          animate={{ x: [0, -20, 20, -15, 15, -10, 10, 0] }}
          transition={{ duration: 0.6 }}
        >

          {/* Floating Kiss Emojis */}
          {kisses.map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: "100vh", x: Math.random() * window.innerWidth, opacity: 0 }}
              animate={{ y: "-10vh", opacity: 1 }}
              transition={{
                duration: 4 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 3,
              }}
              className="absolute text-4xl"
            >
              💋
            </motion.div>
          ))}

          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center z-10"
          >
            <h1 className="text-white text-7xl font-extrabold tracking-widest">
              MUAAAH 💋
            </h1>
            <p className="text-white text-3xl mt-6 font-semibold">
              SHE SAID YES!!!
            </p>
          </motion.div>
        </motion.div>
      ) : (
        /* ================= MAIN VALENTINE SCREEN ================= */
        <div className="absolute inset-0 bg-gradient-to-br from-pink-300 via-pink-400 to-pink-500 flex items-center justify-center overflow-hidden">
          {/* Floating Hearts */}
          {hearts.map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: "100vh", x: Math.random() * window.innerWidth }}
              animate={{ y: "-10vh" }}
              transition={{
                duration: 6 + Math.random() * 5,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
              className="absolute text-pink-200 opacity-70"
            >
              <Heart size={32} fill="currentColor" />
            </motion.div>
          ))}

          {/* Main Card */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 bg-white/20 backdrop-blur-xl rounded-2xl shadow-2xl p-10 text-center max-w-lg"
          >
            <motion.img
              src={jkImage}
              alt="Your boy"
              className="w-52 h-52 object-cover rounded-full mx-auto mb-6 border-4 border-pink-200 shadow-lg"
              initial={{ rotate: -10 }}
              animate={{ rotate: 10 }}
              transition={{ repeat: Infinity, repeatType: "reverse", duration: 3 }}
            />

            <h1 className="text-4xl font-bold text-white mb-4 drop-shadow-lg">
              Will You Be My Rohithtine? 💖
            </h1>

            <p className="text-white mb-6 opacity-90">
              (Click anywhere to start the romantic vibes 🎶)
            </p>

            <div className="flex justify-center gap-6 mt-6 relative h-20">
              <motion.button
                onClick={handleYes}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="bg-pink-600 text-white px-6 py-3 rounded-2xl shadow-xl font-semibold"
              >
                Yes 💘
              </motion.button>

              <motion.button
                onMouseEnter={moveNoButton}
                animate={{ x: noPosition.x, y: noPosition.y }}
                transition={{ type: "spring", stiffness: 300 }}
                whileTap={{ scale: 0.9 }}
                className="bg-white text-pink-600 px-6 py-3 rounded-2xl shadow-xl font-semibold absolute"
              >
                No 🙈
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}