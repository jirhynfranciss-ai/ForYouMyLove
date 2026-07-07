import { useState } from 'react';

const FutureDreams = () => {
  const [selectedCategory, setSelectedCategory] = useState('places');

  const categories = {
    places: {
      title: 'Places We Dream of Visiting 🗺️',
      icon: '✈️',
      color: 'from-blue-400 to-cyan-400',
      items: [
        {
          name: 'Paris, France',
          emoji: '🗼',
          description: 'Walking hand in hand under the Eiffel Tower, sharing croissants in cozy cafés',
          dream: 'Watching the sunset from Montmartre together',
        },
        {
          name: 'Santorini, Greece',
          emoji: '🏝️',
          description: 'Watching the sunset over the white buildings and blue domes',
          dream: 'Having a romantic dinner overlooking the Aegean Sea',
        },
        {
          name: 'Tokyo, Japan',
          emoji: '🏯',
          description: 'Experiencing the cherry blossoms and exploring the vibrant city together',
          dream: 'Making wishes at a traditional shrine',
        },
        {
          name: 'Maldives',
          emoji: '🌴',
          description: 'Relaxing on pristine beaches with crystal clear waters',
          dream: 'Stargazing from our own private villa over water',
        },
        {
          name: 'Northern Lights',
          emoji: '🌌',
          description: 'Witnessing the magical aurora borealis in Iceland or Norway',
          dream: 'Cuddling under the dancing lights in the sky',
        },
        {
          name: 'New York City',
          emoji: '🗽',
          description: 'Exploring the city that never sleeps, from Times Square to Central Park',
          dream: 'Ice skating at Rockefeller Center during the holidays',
        },
      ],
    },
    goals: {
      title: 'Our Shared Dreams & Goals 🎯',
      icon: '⭐',
      color: 'from-purple-400 to-pink-400',
      items: [
        {
          name: 'Build Our Dream Home',
          emoji: '🏡',
          description: 'Creating a cozy space filled with love, laughter, and happy memories',
          dream: 'A place where we can grow old together',
        },
        {
          name: 'Start New Adventures',
          emoji: '🚀',
          description: 'Trying new experiences and creating unforgettable memories together',
          dream: 'From skydiving to cooking classes, doing it all with you',
        },
        {
          name: 'Support Each Other',
          emoji: '🤝',
          description: 'Being there for each other through every challenge and triumph',
          dream: 'Growing stronger together with each passing day',
        },
        {
          name: 'Create Traditions',
          emoji: '🎄',
          description: 'Building our own special traditions and celebrating life together',
          dream: 'Annual trips, special rituals, and meaningful moments',
        },
        {
          name: 'Learn Together',
          emoji: '📚',
          description: 'Growing intellectually and spiritually side by side',
          dream: 'Taking classes, learning languages, exploring new hobbies',
        },
        {
          name: 'Make a Difference',
          emoji: '🌍',
          description: 'Contributing to causes we care about and helping others',
          dream: 'Leaving the world a little better than we found it',
        },
      ],
    },
    moments: {
      title: 'Future Moments I Dream About 💭',
      icon: '💫',
      color: 'from-pink-400 to-rose-400',
      items: [
        {
          name: 'Lazy Sunday Mornings',
          emoji: '☕',
          description: 'Waking up next to you, coffee in bed, nowhere to rush',
          dream: 'Just enjoying each other\'s presence and planning our day',
        },
        {
          name: 'Dancing in the Rain',
          emoji: '🌧️',
          description: 'Spinning you around while raindrops fall, laughing without a care',
          dream: 'Creating magical moments in the simplest ways',
        },
        {
          name: 'Cooking Together',
          emoji: '👨‍🍳',
          description: 'Making meals together, taste-testing, maybe making a mess',
          dream: 'Creating our signature dishes and family recipes',
        },
        {
          name: 'Late Night Talks',
          emoji: '🌙',
          description: 'Deep conversations about life, dreams, and everything in between',
          dream: 'Sharing our thoughts and feelings without any barriers',
        },
        {
          name: 'Celebrating Victories',
          emoji: '🎊',
          description: 'Being there for every achievement, big or small',
          dream: 'Cheering each other on and being each other\'s biggest fans',
        },
        {
          name: 'Growing Old Together',
          emoji: '👴👵',
          description: 'Still holding hands, still laughing, still deeply in love',
          dream: 'Looking back on a lifetime of beautiful memories',
        },
      ],
    },
  };

  type CategoryKey = keyof typeof categories;
  const currentCategory = categories[selectedCategory as CategoryKey];

  return (
    <div className="min-h-screen pt-20 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 bg-clip-text text-transparent">
            Our Future Dreams ✨
          </h1>
          <p className="text-lg md:text-xl text-pink-600 font-light">
            All the beautiful moments and adventures we'll share together
          </p>
        </div>

        {/* Category Selector */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {Object.entries(categories).map(([key, category]) => (
            <button
              key={key}
              onClick={() => setSelectedCategory(key)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === key
                  ? `bg-gradient-to-r ${category.color} text-white shadow-lg scale-105`
                  : 'bg-white/40 backdrop-blur-lg text-gray-700 hover:bg-white/60 border border-white/20'
              }`}
            >
              <span className="mr-2">{category.icon}</span>
              {category.title.split(' ')[0]} {category.title.split(' ')[1]}
            </button>
          ))}
        </div>

        {/* Category Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
          {currentCategory.title}
        </h2>

        {/* Dreams Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentCategory.items.map((item, index) => (
            <div
              key={index}
              className="backdrop-blur-lg bg-white/40 border border-white/20 rounded-2xl p-6 shadow-xl transform transition-all duration-300 hover:scale-105 hover:shadow-2xl group"
            >
              <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${currentCategory.color} flex items-center justify-center text-3xl mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                {item.emoji}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {item.name}
              </h3>
              <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                {item.description}
              </p>
              <div className="pt-3 border-t border-pink-200">
                <p className="text-pink-600 text-sm italic">
                  ✨ {item.dream}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Message */}
        <div className="mt-16 backdrop-blur-lg bg-gradient-to-r from-pink-100/50 to-purple-100/50 border border-white/30 rounded-3xl p-8 md:p-12 shadow-xl text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            Our Greatest Dream
          </h3>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
            Above all the places we'll visit and experiences we'll share, my greatest dream is simple: 
            to spend every day loving you, supporting you, and building a beautiful life together. 
            With you by my side, every dream becomes possible and every moment becomes magical.
          </p>
          <p className="text-xl font-medium text-pink-600">
            Here's to our forever, LIEZZY 💕✨
          </p>
        </div>

        {/* Promise Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="backdrop-blur-lg bg-white/40 border border-white/20 rounded-xl p-6 text-center shadow-lg">
            <div className="text-3xl mb-3">🤞</div>
            <h4 className="font-bold text-gray-800 mb-2">I Promise</h4>
            <p className="text-sm text-gray-600">To make these dreams come true, one by one</p>
          </div>
          <div className="backdrop-blur-lg bg-white/40 border border-white/20 rounded-xl p-6 text-center shadow-lg">
            <div className="text-3xl mb-3">💖</div>
            <h4 className="font-bold text-gray-800 mb-2">I Promise</h4>
            <p className="text-sm text-gray-600">To cherish every moment we share together</p>
          </div>
          <div className="backdrop-blur-lg bg-white/40 border border-white/20 rounded-xl p-6 text-center shadow-lg">
            <div className="text-3xl mb-3">♾️</div>
            <h4 className="font-bold text-gray-800 mb-2">I Promise</h4>
            <p className="text-sm text-gray-600">To love you endlessly, today and always</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FutureDreams;
