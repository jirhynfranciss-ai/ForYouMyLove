import { useState } from 'react';

interface Message {
  name: string;
  message: string;
  date: string;
  emoji: string;
}

const Guestbook = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      name: 'Your Forever Love',
      message: 'LIEZZY, this is where you can leave your thoughts, feelings, or anything you want to share with me. Every word from you is precious to my heart. 💕',
      date: new Date().toLocaleDateString(),
      emoji: '💝',
    },
  ]);

  const [newMessage, setNewMessage] = useState({
    name: '',
    message: '',
    emoji: '💕',
  });

  const emojiOptions = ['💕', '💖', '💝', '💗', '❤️', '💜', '🌸', '🌹', '✨', '⭐', '🦋', '🌈'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.name.trim() && newMessage.message.trim()) {
      const message: Message = {
        name: newMessage.name,
        message: newMessage.message,
        emoji: newMessage.emoji,
        date: new Date().toLocaleDateString(),
      };
      setMessages([message, ...messages]);
      setNewMessage({ name: '', message: '', emoji: '💕' });
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 bg-clip-text text-transparent">
            Our Guestbook 📝
          </h1>
          <p className="text-lg md:text-xl text-pink-600 font-light">
            A special place for your sweet messages and thoughts
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Message Form */}
          <div className="backdrop-blur-lg bg-white/40 border border-white/20 rounded-3xl p-8 shadow-2xl">
            <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              Leave a Message 💌
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  value={newMessage.name}
                  onChange={(e) => setNewMessage({ ...newMessage, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl backdrop-blur-md bg-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all"
                  placeholder="LIEZZY"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Your Message
                </label>
                <textarea
                  value={newMessage.message}
                  onChange={(e) => setNewMessage({ ...newMessage, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl backdrop-blur-md bg-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all h-32 resize-none"
                  placeholder="Share your thoughts, feelings, or anything you'd like to say..."
                  required
                ></textarea>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Pick an Emoji
                </label>
                <div className="grid grid-cols-6 gap-2">
                  {emojiOptions.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setNewMessage({ ...newMessage, emoji })}
                      className={`text-2xl p-3 rounded-lg transition-all ${
                        newMessage.emoji === emoji
                          ? 'bg-gradient-to-r from-pink-400 to-purple-400 scale-110 shadow-lg'
                          : 'bg-white/50 hover:bg-white/80 hover:scale-105'
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-pink-400 via-rose-400 to-purple-400 text-white font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                Send Your Message 💕
              </button>
            </form>
          </div>

          {/* Messages Display */}
          <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
            <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent sticky top-0 bg-pink-50/80 backdrop-blur-md py-2 z-10">
              Messages {messages.length > 0 && `(${messages.length})`}
            </h2>
            {messages.map((msg, index) => (
              <div
                key={index}
                className="backdrop-blur-lg bg-white/40 border border-white/20 rounded-2xl p-6 shadow-lg transform transition-all duration-300 hover:scale-105 animate-fade-in"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r from-pink-400 to-purple-400 flex items-center justify-center text-2xl shadow-md">
                    {msg.emoji}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold text-gray-800">{msg.name}</h4>
                      <span className="text-xs text-pink-500">{msg.date}</span>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{msg.message}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Message */}
        <div className="mt-12 backdrop-blur-lg bg-gradient-to-r from-pink-100/50 to-purple-100/50 border border-white/30 rounded-2xl p-8 shadow-xl text-center">
          <p className="text-lg text-gray-700 italic font-serif mb-2">
            "Every word you write here becomes a treasure I'll cherish forever."
          </p>
          <p className="text-pink-500 font-medium">
            Your thoughts mean the world to me, LIEZZY 💕
          </p>
        </div>
      </div>
    </div>
  );
};

export default Guestbook;
