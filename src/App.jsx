import React, { useState, useEffect } from "react";
import { Heart, IceCream, Mail, X, Sparkles } from "lucide-react";

const FloatingHeart = ({ delay, duration, left, size }) => (
  <div
    className="absolute bottom-0 animate-float opacity-0"
    style={{
      left: `${left}%`,
      animationDelay: `${delay}s`,
      animationDuration: `${duration}s`,
    }}
  >
    <Heart
      className="text-pink-300 fill-pink-200"
      size={size}
    />
  </div>
);

const App = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    // Generate random hearts for background
    const newHearts = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      delay: Math.random() * 5,
      duration: Math.random() * 5 + 5,
      left: Math.random() * 100,
      size: Math.random() * 20 + 10,
    }));
    setHearts(newHearts);
  }, []);

  const handleOpen = () => {
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-100 to-rose-200 flex items-center justify-center overflow-hidden relative font-sans">
      {/* Background Floating Hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {hearts.map((heart) => (
          <FloatingHeart
            key={heart.id}
            delay={heart.delay}
            duration={heart.duration}
            left={heart.left}
            size={heart.size}
          />
        ))}
      </div>

      <div className="max-w-2xl w-full mx-4 z-10 relative perspective-1000">
        {/* The Envelope View */}
        <div
          className={`transition-all duration-1000 transform ${
            isOpen
              ? "opacity-0 scale-150 pointer-events-none absolute inset-0"
              : "opacity-100 scale-100"
          } flex flex-col items-center justify-center`}
        >
          <div
            onClick={handleOpen}
            className="group cursor-pointer relative bg-white w-80 h-56 shadow-2xl rounded-lg flex items-center justify-center transform transition-transform hover:scale-105 hover:-rotate-1 border-2 border-rose-100"
          >
            {/* Envelope Flap Design */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden rounded-lg bg-rose-50">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[160px] border-r-[160px] border-t-[140px] border-l-transparent border-r-transparent border-t-rose-200 drop-shadow-sm transform origin-top transition-transform duration-500 group-hover:scale-y-90"></div>
            </div>

            <div className="z-10 flex flex-col items-center">
              <div className="bg-rose-100 p-3 rounded-full mb-2 group-hover:bg-rose-200 transition-colors">
                <Heart className="text-rose-500 fill-rose-500" size={32} />
              </div>
              <h2 className="text-rose-800 font-serif text-2xl tracking-wide">
                For Irene
              </h2>
              <p className="text-rose-400 text-xs mt-2 font-medium tracking-widest uppercase">
                Tap to Open
              </p>
            </div>
          </div>
        </div>

        {/* The Letter View */}
        <div
          className={`transition-all duration-1000 delay-300 transform ${
            isOpen
              ? "opacity-100 translate-y-0 rotate-0"
              : "opacity-0 translate-y-20 rotate-1"
          }`}
        >
          {isOpen && (
            <div className="bg-white/95 backdrop-blur-sm shadow-xl rounded-xl overflow-hidden border border-white relative max-h-[85vh] overflow-y-auto custom-scrollbar">
              {/* Decorative top bar */}
              <div className="h-2 bg-gradient-to-r from-rose-300 via-pink-400 to-rose-300"></div>

              <div className="p-8 md:p-12">
                {/* Close Button */}
                <button
                  onClick={handleClose}
                  className="absolute top-4 right-4 text-rose-300 hover:text-rose-500 transition-colors"
                >
                  <X size={24} />
                </button>

                {/* Header */}
                <div className="text-center mb-8">
                  <div className="inline-block p-3 rounded-full bg-rose-50 mb-4">
                    <Mail className="text-rose-400" size={24} />
                  </div>
                  <h1 className="font-serif text-3xl md:text-4xl text-rose-800 mb-2">
                    Dear Irene
                  </h1>
                  <div className="h-1 w-20 bg-rose-200 mx-auto rounded-full"></div>
                </div>

                {/* Body Content */}
                <div className="prose prose-rose mx-auto text-gray-700 font-serif leading-relaxed text-lg space-y-6">
                  <p>
                    This is my first love letter ever, because you asked for
                    one. :)
                  </p>

                  <p>
                    Before I met you, I used to wonder if there was someone out
                    there exactly like me. Someone who shares the same traits,
                    the same way of thinking, the same emotions, the same taste
                    in things, but in the form of a woman.
                  </p>

                  <p className="text-rose-600 font-medium italic border-l-4 border-rose-200 pl-4 py-1">
                    I never imagined that I would find all of that in you.
                  </p>

                  <p>
                    On our first date, I remember having a quiet battle inside
                    my head. I kept asking myself,{" "}
                    <em>“Is she the one? Is she going to be my partner?”</em>{" "}
                    because we felt so similar.
                  </p>

                  <p>
                    After we started dating, I don’t know why, but everything
                    suddenly felt easier. My days always seemed brighter, even
                    when the sky was cloudy.
                  </p>

                  <p>
                    I know I can’t force someone to love me for who I am. But I
                    truly hope you can still love me, no matter the
                    circumstances.
                  </p>

                  <p>
                    I’ve been dreaming about a relationship like this for the
                    past few years. And I’m pretty sure you’re the person I’ve
                    been waiting for. It hurts me to see you cry when I’m not
                    there beside you. I want to wipe your tears away and make
                    you feel safe and comfortable.
                  </p>

                  <p>
                    Thank you for these past months and days. I’m so grateful to
                    have you. I hope we can stay together for a long, long time,
                    and facing the world side by side while continuing to
                    support each other.
                  </p>
                </div>

                {/* Footer Section */}
                <div className="mt-12 pt-8 border-t border-rose-100">
                  <div className="bg-rose-50 rounded-xl p-6 text-center transform transition-transform hover:scale-[1.02]">
                    <div className="flex justify-center mb-3">
                      <IceCream className="text-rose-400" size={32} />
                    </div>
                    <p className="text-rose-800 font-medium italic">
                      "And I hope we can still eat ice cream at Indomaret and
                      talk about silly things :)"
                    </p>
                  </div>

                  <div className="mt-8 flex flex-col items-center justify-center text-center">
                    <p className="text-gray-500 text-sm mb-2 font-serif italic">
                      With Love,
                    </p>
                    <h3 className="font-handwriting text-3xl text-rose-600 font-bold font-serif">
                      ryanderon
                    </h3>
                    <div className="flex gap-2 mt-4 text-rose-300">
                      <Sparkles size={16} />
                      <Heart size={16} className="fill-rose-300" />
                      <Sparkles size={16} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes float {
          0% { transform: translateY(100vh) scale(0); opacity: 0; }
          20% { opacity: 0.6; }
          100% { transform: translateY(-100px) scale(1); opacity: 0; }
        }
        .animate-float {
          animation-name: float;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #fff0f5; 
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #fbcfe8; 
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #f9a8d4; 
        }
      `}</style>
    </div>
  );
};

export default App;
