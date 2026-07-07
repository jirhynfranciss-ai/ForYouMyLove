import { useState } from 'react';

const LoveLetters = () => {
  const [selectedLetter, setSelectedLetter] = useState<number | null>(0);

  const letters = [
    {
      title: 'To My Dearest LIEZZY',
      date: 'Forever in My Heart',
      content: `My Beloved LIEZZY,

As I sit here writing this, my heart overflows with love for you. Words seem inadequate to express the depth of my feelings, but I'll try my best.

You are the light that brightens my darkest days, the warmth that comforts me in the coldest moments, and the joy that fills every corner of my heart. From the moment we connected on POPUP, my life has been transformed in the most beautiful way.

Every day with you is a gift I cherish. Your smile makes my heart skip a beat, your laughter is my favorite symphony, and your presence is my safe haven. You've taught me what true love means – it's patient, kind, and unconditional.

I want you to know that I see you, all of you. Your strength amazes me, your kindness inspires me, and your love completes me. You are everything I've ever dreamed of and so much more.

Thank you for being you, for loving me, for choosing me. I promise to treasure you, to support you, and to love you with all that I am, today and always.

Forever yours,
Your Love 💕`,
    },
    {
      title: 'The Day I Realized',
      date: 'A Special Memory',
      content: `My Sweet LIEZZY,

Do you remember when I first realized I was falling in love with you? It wasn't a grand moment or a dramatic revelation. It was in the quiet, simple moments we shared.

It was when you laughed at my silly jokes, when you listened to me ramble about my day, when you shared your dreams and fears with me. It was in every "good morning" text that made my day start with a smile, and every "goodnight" message that made me sleep with peace in my heart.

I realized I was falling in love with you when I found myself thinking about you constantly, when your happiness became more important than my own, when I started seeing my future and you were in every scene.

You didn't just capture my heart; you became my heart. And I wouldn't have it any other way.

With all my love,
Always 💝`,
    },
    {
      title: 'What You Mean to Me',
      date: 'My Truth',
      content: `Dearest LIEZZY,

How do I explain what you mean to me? You are my everything, but let me try to put it into words.

You are my morning sunshine and my evening star. You are the reason I wake up with hope and go to sleep with gratitude. You are my best friend, my partner, my confidant, and my greatest blessing.

When I'm with you, I'm home. It doesn't matter where we are or what we're doing – your presence makes everything feel right. You've shown me a love so pure, so genuine, that it has changed me for the better.

You inspire me to be a better person. You motivate me to chase my dreams. You support me through my challenges. And most importantly, you love me for who I am, flaws and all.

I want you to know that I'm here for you, always. Through the good times and the challenging ones, through laughter and tears, I'm by your side. Because that's what love is – it's choosing each other, every single day.

I love you more than yesterday, less than tomorrow.

Eternally yours,
Your Forever Love 💖`,
    },
    {
      title: 'Our Future Together',
      date: 'Dreams & Promises',
      content: `My Beautiful LIEZZY,

When I think about the future, I see us. I see lazy Sunday mornings with coffee and cuddles. I see adventures to places we've always dreamed of visiting. I see building a life filled with love, laughter, and countless beautiful memories.

I see us supporting each other's dreams and celebrating each other's victories. I see us growing old together, still holding hands, still making each other laugh, still deeply in love.

I promise to be patient with you, to listen to you, to understand you. I promise to make you laugh when you're sad, to comfort you when you're worried, to celebrate with you when you're happy.

I promise to love you on the easy days and especially on the hard days. I promise to choose you, over and over again, in every moment we share.

Our love story started on POPUP, but it will continue for a lifetime. Because you, my darling LIEZZY, are my forever.

With endless love and countless promises,
Yours Always 💕✨`,
    },
  ];

  return (
    <div className="min-h-screen pt-20 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 bg-clip-text text-transparent">
            Love Letters 💌
          </h1>
          <p className="text-lg md:text-xl text-pink-600 font-light">
            Words from my heart, written just for you
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Letter Selection */}
          <div className="md:col-span-1 space-y-4">
            {letters.map((letter, index) => (
              <div
                key={index}
                onClick={() => setSelectedLetter(index)}
                className={`backdrop-blur-lg bg-white/40 border border-white/20 rounded-xl p-4 cursor-pointer transform transition-all duration-300 hover:scale-105 ${
                  selectedLetter === index ? 'bg-gradient-to-r from-pink-200/50 to-purple-200/50 shadow-2xl scale-105' : 'shadow-lg'
                }`}
              >
                <h3 className="font-bold text-gray-800 mb-1">{letter.title}</h3>
                <p className="text-sm text-pink-500">{letter.date}</p>
              </div>
            ))}
          </div>

          {/* Letter Content */}
          <div className="md:col-span-2">
            {selectedLetter !== null && (
              <div className="backdrop-blur-lg bg-white/40 border border-white/20 rounded-2xl p-8 md:p-12 shadow-2xl transform transition-all duration-500 animate-fade-in">
                <div className="mb-6">
                  <h2 className="text-3xl font-bold text-gray-800 mb-2 font-serif">
                    {letters[selectedLetter].title}
                  </h2>
                  <p className="text-pink-500 italic text-sm">
                    {letters[selectedLetter].date}
                  </p>
                </div>
                
                <div className="prose prose-lg max-w-none">
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line font-serif text-lg">
                    {letters[selectedLetter].content}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-pink-200">
                  <p className="text-center text-pink-400 text-sm italic">
                    Sealed with love and endless kisses 💋
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom decoration */}
        <div className="mt-12 text-center">
          <p className="text-pink-400 text-sm">
            ✉️ Each letter carries a piece of my heart to yours ✉️
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoveLetters;
