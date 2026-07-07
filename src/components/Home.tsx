import { useState, useEffect } from 'react';

const Home = () => {
  const [quote, setQuote] = useState('');
  const [timeElapsed, setTimeElapsed] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  const quotes = [
    "In your light, I learn how to love. In your beauty, how to make poems.",
    "You are my today and all of my tomorrows.",
    "Every love story is beautiful, but ours is my favorite.",
    "I fell in love the way you fall asleep: slowly, and then all at once.",
    "You are the finest, loveliest, tenderest, and most beautiful person I have ever known.",
    "I love you not only for what you are, but for what I am when I am with you.",
    "You are my sun, my moon, and all my stars.",
    "In all the world, there is no heart for me like yours.",
  ];

  useEffect(() => {
    // Set random quote on component mount
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  }, []);

  useEffect(() => {
    // Calculate time since relationship started (example: January 1, 2024)
    const startDate = new Date('2024-01-01T00:00:00');
    
    const updateTimer = () => {
      const now = new Date();
      const difference = now.getTime() - startDate.getTime();
      
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);
      
      setTimeElapsed({ days, hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen pt-20 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 bg-clip-text text-transparent">
            For LIEZZY
          </h1>
          <p className="text-xl md:text-2xl text-pink-600 mb-8 font-light">
            My Love, My Everything, My Forever
          </p>
          
          {/* Glassmorphism Card with Welcome Message */}
          <div className="backdrop-blur-lg bg-white/40 border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl max-w-3xl mx-auto mb-12">
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
              This website is a love letter to you, LIEZZY. Every page, every word, every moment captured here 
              is a testament to how much you mean to me. From the day we met on the POPUP app to this very moment, 
              you've filled my life with joy, laughter, and endless love.
            </p>
            <p className="text-md text-pink-600 italic">
              Welcome to our digital sanctuary of love 💕
            </p>
          </div>

          {/* Romantic Quote */}
          <div className="backdrop-blur-lg bg-gradient-to-r from-pink-100/50 to-purple-100/50 border border-white/30 rounded-2xl p-6 md:p-8 max-w-2xl mx-auto mb-12 shadow-xl">
            <p className="text-lg md:text-xl text-gray-700 italic font-serif">
              "{quote}"
            </p>
          </div>
        </div>

        {/* Relationship Timer */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            Our Time Together ⏰
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto">
            {[
              { value: timeElapsed.days, label: 'Days' },
              { value: timeElapsed.hours, label: 'Hours' },
              { value: timeElapsed.minutes, label: 'Minutes' },
              { value: timeElapsed.seconds, label: 'Seconds' },
            ].map((item, index) => (
              <div
                key={index}
                className="backdrop-blur-lg bg-white/40 border border-white/20 rounded-2xl p-6 shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent mb-2">
                  {item.value}
                </div>
                <div className="text-sm md:text-base text-pink-600 font-medium">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
          <p className="text-center mt-6 text-pink-500 font-light">
            ...and counting every precious moment with you ✨
          </p>
        </div>

        {/* Love Declaration */}
        <div className="backdrop-blur-lg bg-gradient-to-br from-rose-100/50 via-pink-100/50 to-purple-100/50 border border-white/30 rounded-3xl p-8 md:p-12 shadow-2xl max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            A Message From My Heart 💝
          </h2>
          <div className="space-y-4 text-gray-700 text-center">
            <p className="text-lg leading-relaxed">
              LIEZZY, you came into my life like a beautiful dream I never want to wake from. 
              What started as a simple conversation on POPUP has blossomed into the most beautiful love story I could ever imagine.
            </p>
            <p className="text-lg leading-relaxed">
              You make every day brighter, every moment sweeter, and every dream more magical. 
              Your smile lights up my world, your laughter is my favorite melody, and your love is my greatest treasure.
            </p>
            <p className="text-lg leading-relaxed">
              This website is just a small glimpse into how much you mean to me. 
              Explore each section to discover the depth of my love, our beautiful journey, and the dreams we share.
            </p>
            <p className="text-xl font-medium text-pink-600 mt-8">
              I love you more than words can express 💕
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
