import { useState, useEffect } from 'react';

const ReasonsWhy = () => {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);

  const reasons = [
    {
      emoji: '😊',
      title: 'Your Smile',
      description: 'Your smile brightens my entire world and makes everything better.',
      color: 'from-pink-400 to-rose-400',
    },
    {
      emoji: '❤️',
      title: 'Your Heart',
      description: 'Your kind and compassionate heart inspires me to be a better person every day.',
      color: 'from-rose-400 to-red-400',
    },
    {
      emoji: '✨',
      title: 'Your Spirit',
      description: 'Your beautiful spirit and positive energy light up every room you enter.',
      color: 'from-purple-400 to-pink-400',
    },
    {
      emoji: '🌟',
      title: 'Your Uniqueness',
      description: 'You are one of a kind, and I love everything that makes you uniquely you.',
      color: 'from-yellow-400 to-orange-400',
    },
    {
      emoji: '💬',
      title: 'Our Conversations',
      description: 'I can talk to you for hours and never get bored. You understand me like no one else.',
      color: 'from-blue-400 to-purple-400',
    },
    {
      emoji: '🎵',
      title: 'Your Laughter',
      description: 'Your laughter is my favorite sound in the world. It brings joy to my heart.',
      color: 'from-pink-500 to-purple-500',
    },
    {
      emoji: '🌸',
      title: 'Your Beauty',
      description: 'Both inside and out, you are the most beautiful person I have ever known.',
      color: 'from-rose-300 to-pink-400',
    },
    {
      emoji: '💪',
      title: 'Your Strength',
      description: 'Your resilience and determination inspire me to overcome any challenge.',
      color: 'from-indigo-400 to-purple-400',
    },
    {
      emoji: '🎨',
      title: 'Your Creativity',
      description: 'The way you see the world and express yourself is absolutely amazing.',
      color: 'from-teal-400 to-cyan-400',
    },
    {
      emoji: '🤗',
      title: 'Your Support',
      description: 'You always believe in me and support my dreams, no matter what.',
      color: 'from-orange-400 to-red-400',
    },
    {
      emoji: '🌈',
      title: 'Your Optimism',
      description: 'You help me see the bright side of everything and fill my life with hope.',
      color: 'from-pink-400 to-purple-400',
    },
    {
      emoji: '🎁',
      title: 'Your Thoughtfulness',
      description: 'The little things you do show how much you care, and I notice every single one.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      emoji: '🌙',
      title: 'Your Presence',
      description: 'Just being with you makes me feel at peace and completely happy.',
      color: 'from-indigo-300 to-blue-400',
    },
    {
      emoji: '💝',
      title: 'Your Love',
      description: 'The way you love me makes me feel cherished, valued, and incredibly blessed.',
      color: 'from-rose-400 to-pink-500',
    },
    {
      emoji: '🦋',
      title: 'Your Growth',
      description: 'Watching you grow and achieve your goals makes me so incredibly proud.',
      color: 'from-purple-400 to-pink-400',
    },
    {
      emoji: '☀️',
      title: 'Your Energy',
      description: 'Your vibrant energy and zest for life are absolutely contagious.',
      color: 'from-yellow-400 to-orange-500',
    },
    {
      emoji: '🎭',
      title: 'Your Personality',
      description: 'Every aspect of your personality is something I adore and appreciate.',
      color: 'from-pink-500 to-purple-500',
    },
    {
      emoji: '🌺',
      title: 'Your Compassion',
      description: 'The way you care for others shows the beautiful soul you have.',
      color: 'from-rose-400 to-pink-400',
    },
    {
      emoji: '🎪',
      title: 'Your Fun Side',
      description: 'You know how to make every moment fun and memorable.',
      color: 'from-red-400 to-pink-400',
    },
    {
      emoji: '♾️',
      title: 'Everything',
      description: 'I love you for a million reasons, and I discover new ones every single day.',
      color: 'from-pink-500 to-purple-500',
    },
  ];

  useEffect(() => {
    // Animate cards appearing one by one
    reasons.forEach((_, index) => {
      setTimeout(() => {
        setVisibleCards(prev => [...prev, index]);
      }, index * 100);
    });
  }, []);

  return (
    <div className="min-h-screen pt-20 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 bg-clip-text text-transparent">
            Reasons Why I Love You 💝
          </h1>
          <p className="text-lg md:text-xl text-pink-600 font-light mb-6">
            A collection of all the things that make you so special
          </p>
          <p className="text-md text-gray-600 italic">
            (Spoiler: There are infinite reasons, but here are some of my favorites)
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className={`backdrop-blur-lg bg-white/40 border border-white/20 rounded-2xl p-6 shadow-xl transform transition-all duration-500 hover:scale-105 hover:shadow-2xl ${
                visibleCards.includes(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${reason.color} flex items-center justify-center text-3xl mb-4 mx-auto shadow-lg`}>
                {reason.emoji}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2 text-center">
                {reason.title}
              </h3>
              <p className="text-gray-600 text-center text-sm leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Message */}
        <div className="mt-16 backdrop-blur-lg bg-gradient-to-r from-pink-100/50 to-purple-100/50 border border-white/30 rounded-2xl p-8 shadow-xl text-center">
          <p className="text-xl text-gray-700 italic font-serif mb-4">
            "I could write a thousand reasons and still not capture the full depth of my love for you."
          </p>
          <p className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            I love you endlessly, LIEZZY 💕
          </p>
        </div>
      </div>
    </div>
  );
};

export default ReasonsWhy;
