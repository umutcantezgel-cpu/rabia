import React, { useState, useEffect } from 'react';
// config passed as prop

const Card = ({ children, className = "" }) => <div className={`glass rounded-2xl p-6 ${className}`}>{children}</div>;
const Input = (props) => <input className="w-full rounded-xl border border-white/40 bg-white/50 px-4 py-2 outline-none focus:bg-white/80 transition-colors" {...props} />;
const Button = ({ children, variant, className = "", ...props }) => <button className={`rounded-full px-6 py-2 transition-all ${variant === 'primary' ? 'bg-pink-500 text-white shadow-glow hover:bg-pink-600' : 'bg-white/70 hover:bg-white'} ${className}`} {...props}>{children}</button>;
import { Heart, Search } from 'lucide-react';

export default function Gaestebuch({ config }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [allBlessings, setAllBlessings] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showForm, setShowForm] = useState(true);
  const [likes, setLikes] = useState(() => {
    try {
      const stored = localStorage.getItem('blessings-likes');
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('blessings-likes', JSON.stringify(likes));
    } catch (error) {
      console.error('Failed to save likes:', error);
    }
  }, [likes]);

  useEffect(() => {
    // This would fetch from your backend/Google Sheets API
    setAllBlessings([
      { id: '1', name: 'Mother', message: 'My dearest children, seeing your love blossom over these 5 years has been my greatest joy. Your partnership is built on respect, laughter, and unwavering support. May your bond continue to grow stronger with each passing season. All my love always.', role: 'family' },
      { id: '2', name: 'Father', message: 'To the wonderful couple, your journey together reflects true commitment and happiness. The way you support each other\'s dreams is inspiring. Wishing you endless adventures and a lifetime of shared smiles. So proud of you both.', role: 'family' },
      { id: '3', name: 'Friends', message: 'Happy Anniversary to our favorite couple! Your love story is one for the books. From all of us, here\'s to many more years of laughter, great times, and the incredible friendship we all share. Cheers to you both!', role: 'friend' }
    ]);
  }, []);

  const isValidEmail = (email) => {
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailPattern.test(email.trim());
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isValidEmail(formData.email)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (formData.name && formData.email && formData.message) {
      setErrorMessage('');
      setLoading(true);

      try {
        const response = await fetch('/.netlify/functions/submit-blessings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });

        const result = await response.json();

        if (response.ok && result.success) {
          setSubmitted(true);
          setFormData({ name: '', email: '', message: '' });
          setTimeout(() => {
            setSubmitted(false);
            if (config.blessings?.showAllBlessings) {
              setShowForm(false);
            }
          }, 2000);
        } else {
          setErrorMessage(result.message || 'Something went wrong. Please try again.');
        }
      } catch (error) {
        console.error('Error submitting blessing:', error);
        setErrorMessage('An unexpected error occurred. Please try again.');
      } finally {
        setLoading(false);
      }
    }
  };

  const filteredBlessings = allBlessings.filter((blessing) =>
    blessing.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    blessing.message?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleLike = (blessingId) => {
    if (!config.blessings?.enableLikes) return;
    
    setLikes((prevLikes) => {
      const newLikes = { ...prevLikes };
      if (newLikes[blessingId]) {
        delete newLikes[blessingId];
      } else {
        newLikes[blessingId] = true;
      }
      return newLikes;
    });
  };

  const getLikeCount = (blessingId) => {
    return likes[blessingId] ? 1 : 0; 
  };

  const isLiked = (blessingId) => {
    return !!likes[blessingId];
  };

  return (
    <main className="min-h-screen bg-[#fdfbf7] flex flex-col items-center pt-24 pb-20">
      
      {/* Page Title from tsx */}
      <div className="text-center mb-16 px-4">
        <h1 className="text-4xl sm:text-6xl font-serif font-bold text-text-ink mb-4">
          Our Love Story
        </h1>
        <p className="text-lg sm:text-xl text-text-muted max-w-2xl mx-auto italic">
          Messages from those who cherish and celebrate your journey together
        </p>
      </div>

      <div className="w-full max-w-5xl px-4">
        {/* Toggle Buttons */}
        {config.blessings?.showAllBlessings && (
          <div className="flex justify-center gap-4 mb-12">
            <Button
              variant={showForm ? 'primary' : 'secondary'}
              onClick={() => setShowForm(true)}
              className="font-serif tracking-wide"
            >
              Leave a Blessing
            </Button>
            <Button
              variant={!showForm ? 'primary' : 'secondary'}
              onClick={() => setShowForm(false)}
              className="font-serif tracking-wide"
            >
              Guest Book ({allBlessings.length})
            </Button>
          </div>
        )}

        {/* Form Section */}
        {showForm && (
          <div className="max-w-2xl mx-auto mb-12">
            {!submitted ? (
              <Card className="p-8 sm:p-12 shadow-xl bg-white border border-[#f0ebe1] rounded-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-100 via-amber-200 to-amber-100"></div>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-serif font-medium text-text-body mb-2 uppercase tracking-widest">
                      Your Name
                    </label>
                    <Input
                      type="text"
                      name="name"
                      placeholder="Write your name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="border-b border-[#e5e0d8] focus:border-amber-400 bg-transparent rounded-none px-0"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-serif font-medium text-text-body mb-2 uppercase tracking-widest">
                      Your Email
                    </label>
                    <Input
                      type="email"
                      name="email"
                      placeholder="Your email address"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      error={errorMessage.includes('email')}
                      className="border-b border-[#e5e0d8] focus:border-amber-400 bg-transparent rounded-none px-0"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-serif font-medium text-text-body mb-2 uppercase tracking-widest">
                      Your Message
                    </label>
                    <textarea
                      name="message"
                      className="w-full min-h-[150px] resize-none border border-[#e5e0d8] rounded p-4 focus:outline-none focus:ring-1 focus:ring-amber-400 bg-transparent font-serif"
                      placeholder="Share a memory or wish for the couple..."
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  {errorMessage && (
                    <div className="p-4 bg-red-50 text-red-700 rounded text-sm font-medium">
                      {errorMessage}
                    </div>
                  )}

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={loading}
                    className="w-full bg-text-ink hover:bg-text-body text-white font-serif uppercase tracking-widest py-4"
                  >
                    {loading ? 'Inscribing...' : 'Sign Guestbook'}
                  </Button>
                </form>
              </Card>
            ) : (
              <Card className="p-12 text-center border border-[#f0ebe1] bg-white rounded-xl shadow-lg">
                <div className="text-6xl mb-6">✨</div>
                <h2 className="text-3xl font-serif font-bold text-text-ink mb-4">
                  Thank You!
                </h2>
                <p className="text-text-muted text-lg">
                  Your beautiful words have been added to our guestbook.
                </p>
              </Card>
            )}
          </div>
        )}

        {/* View All Blessings - Guestbook Style */}
        {!showForm && config.blessings?.showAllBlessings && (
          <div className="max-w-4xl mx-auto">
            {config.blessings?.enableSearch && (
              <div className="mb-10 max-w-md mx-auto">
                <Input
                  type="text"
                  placeholder="Search entries..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="rounded-full px-6 py-3 border-[#e5e0d8] shadow-sm text-center font-serif"
                />
              </div>
            )}

            {filteredBlessings.length > 0 ? (
              <div className="grid gap-8">
                {filteredBlessings.map((blessing, index) => {
                  const blessingId = blessing.id || `blessing-${index}`;
                  const liked = isLiked(blessingId);
                  
                  return (
                    <div key={index} className="bg-white p-8 sm:p-12 shadow-md rounded border border-[#f0ebe1] relative">
                      {/* Decorative elements for the "paper" look */}
                      <div className="absolute top-0 left-4 w-4 h-full border-l-2 border-r-2 border-[#f0ebe1] opacity-50"></div>
                      
                      <div className="relative pl-6">
                        <p className="font-serif text-lg sm:text-xl text-text-ink leading-relaxed italic mb-8">
                          "{blessing.message}"
                        </p>
                        <div className="flex items-end justify-between mt-6 pt-6 border-t border-[#f0ebe1]">
                          <div>
                            <h3 className="font-serif font-bold text-text-ink text-lg">{blessing.name}</h3>
                            {blessing.timestamp && (
                              <p className="text-sm text-text-soft mt-1 uppercase tracking-wider">{blessing.timestamp}</p>
                            )}
                          </div>
                          
                          {config.blessings?.enableLikes && (
                            <button
                              onClick={() => toggleLike(blessingId)}
                              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                                liked
                                  ? 'text-red-500 bg-red-50'
                                  : 'text-text-soft hover:text-red-500 hover:bg-red-50'
                              }`}
                              aria-label={liked ? 'Unlike' : 'Like'}
                            >
                              <svg
                                className={`w-6 h-6 ${liked ? 'fill-current' : 'fill-none'}`}
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={1.5}
                                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                                />
                              </svg>
                              <span className="text-sm font-medium">{getLikeCount(blessingId)}</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-white p-12 text-center border border-[#f0ebe1] rounded shadow-md">
                <p className="text-text-soft text-lg font-serif italic">
                  {searchQuery ? 'No entries found matching your search.' : 'The guestbook is waiting for its first entry.'}
                </p>
              </div>
            )}
            
            {/* Guestbook End Cover */}
            {!showForm && filteredBlessings.length > 0 && (
               <div className="mt-12 bg-[#2a2a2a] text-white p-12 text-center rounded shadow-xl">
                 <h2 className="text-2xl font-serif italic mb-2">Always & Forever</h2>
                 <p className="text-sm uppercase tracking-widest opacity-70 mb-6">Your Love Story Continues...</p>
                 <div className="flex justify-center gap-2 mb-6 text-amber-200">
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                 </div>
                 <p className="text-[#d0c8b0] max-w-lg mx-auto mb-8 font-serif leading-relaxed">
                   May your love continue to be a beautiful journey filled with shared dreams, laughter, and a bond that grows stronger with each season.
                 </p>
                 <p className="font-serif italic text-sm opacity-50">
                    With all our love,<br/>Your Family & Friends
                 </p>
               </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}