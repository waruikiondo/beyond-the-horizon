import React, { useState, useEffect } from 'react';
import { Menu, X, Instagram, Twitter, Youtube, MapPin, Tent, Mountain, Mic, ChevronRight, Mail, ArrowUpRight } from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Podcast', href: '#podcast' },
    { name: 'Journal', href: '#journal' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="font-sans text-stone-800 bg-stone-50 selection:bg-orange-200">
      {/* Navigation */}
      <nav 
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <a href="#" className="text-2xl font-bold tracking-tight text-emerald-900 flex items-center gap-2">
            <Mountain className="h-6 w-6" />
            <span>BTH.</span>
          </a>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-stone-600 hover:text-orange-600 font-medium transition-colors text-sm uppercase tracking-wider"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={toggleMenu} className="md:hidden text-stone-800 p-2">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-stone-100 shadow-lg py-4 px-4 flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMenuOpen(false)}
                className="text-lg font-medium text-stone-700 hover:text-orange-600"
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image Placeholder with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=2021&q=80" 
            alt="Travel Landscape" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-stone-50/90"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <span className="inline-block py-1 px-3 rounded-full bg-orange-100 text-orange-800 text-xs font-bold tracking-widest uppercase mb-6 animate-fade-in-up">
            Kenya & Beyond
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-sm">
            Beyond The Horizon
          </h1>
          <p className="text-xl md:text-2xl text-stone-200 mb-10 max-w-2xl mx-auto font-light">
            Documenting the journey of a Kenyan girl who finds home in the wild. Hiking, camping, and storytelling.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#journal" className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-full font-medium transition-all transform hover:scale-105 flex items-center justify-center gap-2">
              Read the Journal <ChevronRight size={18} />
            </a>
            <a href="#podcast" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-3 rounded-full font-medium transition-all flex items-center justify-center gap-2">
              <Mic size={18} /> Listen to Podcast
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 bg-stone-50">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-orange-200 rounded-2xl"></div>
            <img 
              src="/onyango.png" 
              alt="Hiker in Kenya" 
              className="relative rounded-2xl shadow-xl w-full object-cover h-[600px]"
            />
            <div className="absolute bottom-8 right-8 bg-white p-6 rounded-xl shadow-lg max-w-xs">
              <p className="font-serif italic text-stone-600 text-lg">"The best view comes after the hardest climb."</p>
            </div>
          </div>
          <div>
            <h2 className="text-orange-600 font-bold tracking-widest uppercase text-sm mb-2">About Me</h2>
            <h3 className="text-4xl font-bold text-emerald-950 mb-6">Jambo! I'm Beatrice.</h3>
            <div className="space-y-6 text-stone-600 text-lg leading-relaxed">
              <p>
                I am a Kenyan traveler with a restless soul and a deep love for the outdoors. My journey isn't just about ticking destinations off a list; it's about the feeling of the earth beneath my boots and the silence of the campsite at night.
              </p>
              <p>
                Whether I'm summiting Mount Kilimanjaro, camping in the Tsavo wilderness, or exploring hidden gems across East Africa, I document it all to inspire you to go <strong>Beyond the Horizon</strong>.
              </p>
              <p>
                Through my blog and podcast, I share practical tips, raw stories, and the beautiful reality of traveling as an African woman.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-3 gap-6">
              <div className="text-center p-4 bg-white rounded-xl shadow-sm border border-stone-100">
                <Mountain className="mx-auto text-emerald-600 mb-2 h-8 w-8" />
                <span className="block font-bold text-xl text-stone-900">15+</span>
                <span className="text-sm text-stone-500">Summits</span>
              </div>
              <div className="text-center p-4 bg-white rounded-xl shadow-sm border border-stone-100">
                <Tent className="mx-auto text-orange-600 mb-2 h-8 w-8" />
                <span className="block font-bold text-xl text-stone-900">40+</span>
                <span className="text-sm text-stone-500">Campsites</span>
              </div>
              <div className="text-center p-4 bg-white rounded-xl shadow-sm border border-stone-100">
                <MapPin className="mx-auto text-blue-600 mb-2 h-8 w-8" />
                <span className="block font-bold text-xl text-stone-900">10</span>
                <span className="text-sm text-stone-500">Countries</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Podcast Banner */}
      <section id="podcast" className="py-20 bg-emerald-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
          <Mic size={400} />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="md:w-1/2">
            <div className="flex items-center gap-3 mb-4 text-emerald-300">
              <span className="w-12 h-1 bg-emerald-400"></span>
              <span className="uppercase tracking-widest font-bold text-sm">Now Streaming</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Beyond The Horizon Podcast</h2>
            <p className="text-emerald-100 text-lg mb-8 leading-relaxed">
              Join me as I sit down with fellow hikers, adventurers, and travelers. We talk about the gear that failed us, the trails that changed us, and the lessons learned when things didn't go as planned.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-medium flex items-center gap-2 transition-colors">
                 Listen on Spotify
              </button>
              <button className="bg-transparent border border-emerald-400 hover:bg-emerald-800 text-white px-6 py-3 rounded-full font-medium flex items-center gap-2 transition-colors">
                 Apple Podcasts
              </button>
            </div>
          </div>
          <div className="md:w-1/3 bg-emerald-800/50 p-8 rounded-2xl backdrop-blur-sm border border-emerald-700">
            <h3 className="font-bold text-xl mb-4 border-b border-emerald-600 pb-2">Latest Episode</h3>
            <div className="bg-emerald-950 p-4 rounded-lg mb-4 flex gap-4 items-center">
              <div className="bg-orange-500 w-12 h-12 rounded flex items-center justify-center font-bold text-xl">
                Ep.
              </div>
              <div>
                <h4 className="font-bold">Surviving Mt. Kilimanjaro</h4>
                <p className="text-sm text-emerald-400">54 min • Hiking Series</p>
              </div>
            </div>
            <p className="text-sm text-emerald-200 mb-4">
              A deep dive into the Machame Route, dealing with altitude sickness, and the feeling of reaching Uhuru Peak.
            </p>
            <a href="#" className="text-orange-400 hover:text-orange-300 text-sm font-bold flex items-center gap-1">
              Play Episode <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* Journal / Blog Section */}
      <section id="journal" className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-orange-600 font-bold tracking-widest uppercase text-sm mb-2">Travel Journal</h2>
          <h3 className="text-4xl font-bold text-emerald-950">Recent Adventures</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Post 1 */}
          <article className="group cursor-pointer flex flex-col h-full bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100 overflow-hidden">
            <div className="relative h-64 overflow-hidden">
              <img 
                src="/kilimanjaro.png" 
                alt="Kilimanjaro" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-emerald-800">
                HIKING
              </div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <div className="text-stone-500 text-sm mb-2">March 28, 2024</div>
              <h4 className="text-xl font-bold text-stone-900 mb-3 group-hover:text-orange-600 transition-colors">
                Summiting the Roof of Africa: My Kilimanjaro Story
              </h4>
              <p className="text-stone-600 text-sm line-clamp-3 mb-4 flex-grow">
                Uhuru peak stands at 5895m above sea level. Here is the full breakdown of my 6-day trek via the Machame route, the tears, the joy, and the cold.
              </p>
              <span className="text-orange-600 font-medium text-sm flex items-center gap-1">
                Read Full Story <ArrowUpRight size={14} />
              </span>
            </div>
          </article>

          {/* Post 2 */}
          <article className="group cursor-pointer flex flex-col h-full bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100 overflow-hidden">
            <div className="relative h-64 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Camping Gear" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-orange-800">
                TIPS & GEAR
              </div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <div className="text-stone-500 text-sm mb-2">March 11, 2024</div>
              <h4 className="text-xl font-bold text-stone-900 mb-3 group-hover:text-orange-600 transition-colors">
                What to Pack for a Multi-Day Hike in Kenya
              </h4>
              <p className="text-stone-600 text-sm line-clamp-3 mb-4 flex-grow">
                From fleece jackets to the right hiking boots. Here is my essential checklist for surviving the erratic mountain weather in East Africa.
              </p>
              <span className="text-orange-600 font-medium text-sm flex items-center gap-1">
                Read Full Story <ArrowUpRight size={14} />
              </span>
            </div>
          </article>

          {/* Post 3 */}
          <article className="group cursor-pointer flex flex-col h-full bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100 overflow-hidden">
            <div className="relative h-64 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Safari Tent" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-blue-800">
                CAMPING
              </div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <div className="text-stone-500 text-sm mb-2">February 15, 2024</div>
              <h4 className="text-xl font-bold text-stone-900 mb-3 group-hover:text-orange-600 transition-colors">
                Camping in the Wild: A Weekend in Tsavo
              </h4>
              <p className="text-stone-600 text-sm line-clamp-3 mb-4 flex-grow">
                Waking up to the sound of elephants nearby. Why solo camping in Kenya's parks is the ultimate therapy for a busy city life.
              </p>
              <span className="text-orange-600 font-medium text-sm flex items-center gap-1">
                Read Full Story <ArrowUpRight size={14} />
              </span>
            </div>
          </article>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
               <h2 className="text-orange-600 font-bold tracking-widest uppercase text-sm mb-2">Visual Diary</h2>
               <h3 className="text-3xl font-bold text-emerald-950">@onyangobeatrice</h3>
            </div>
            <a href="#" className="hidden md:flex items-center gap-2 text-stone-600 hover:text-orange-600 font-medium">
              <Instagram size={20} /> Follow on Instagram
            </a>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             <div className="aspect-square rounded-lg overflow-hidden bg-stone-200 group relative">
                <img src="/boots.png" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Hiking boots" />
             </div>
             <div className="aspect-square rounded-lg overflow-hidden bg-stone-200 group relative md:col-span-2 md:row-span-2">
                <img src="https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Kenyan Savannah" />
                 <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
             </div>
             <div className="aspect-square rounded-lg overflow-hidden bg-stone-200 group relative">
                <img src="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Camping tent" />
             </div>
             <div className="aspect-square rounded-lg overflow-hidden bg-stone-200 group relative">
                <img src="https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Mountain View" />
             </div>
             <div className="aspect-square rounded-lg overflow-hidden bg-stone-200 group relative">
                <img src="/coffee.png" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Coffee with view" />
             </div>
          </div>
          <div className="mt-8 text-center md:hidden">
            <a href="https://www.instagram.com/onyango_bt/" className="inline-flex items-center gap-2 text-orange-600 font-medium border border-orange-200 px-6 py-2 rounded-full">
              <Instagram size={20} /> Follow Me
            </a>
          </div>
        </div>
      </section>

      {/* Newsletter / Contact */}
      <section id="contact" className="py-24 px-4 bg-white">
        <div className="max-w-4xl mx-auto bg-emerald-50 rounded-3xl p-8 md:p-16 text-center border border-emerald-100">
          <Mail className="mx-auto text-emerald-600 h-12 w-12 mb-6" />
          <h2 className="text-3xl font-bold text-emerald-950 mb-4">Join the Adventure</h2>
          <p className="text-stone-600 mb-8 max-w-lg mx-auto">
            Get hiking guides, gear reviews, and stories from the trails of Kenya delivered straight to your inbox. No spam, just adventure.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-grow px-6 py-3 rounded-full border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-stone-800"
            />
            <button className="bg-emerald-800 hover:bg-emerald-900 text-white px-8 py-3 rounded-full font-bold transition-colors">
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-12 px-4 border-t border-stone-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 text-white font-bold text-xl">
            <Mountain className="text-orange-500 h-6 w-6" />
            <span>Beyond The Horizon</span>
          </div>
          
          <div className="flex gap-8 text-sm">
            <a href="#" className="hover:text-white transition-colors">Home</a>
            <a href="#" className="hover:text-white transition-colors">About</a>
            <a href="#" className="hover:text-white transition-colors">Podcast</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>

          <div className="flex gap-4">
 <a href="[https://www.instagram.com/onyango_bt/](https://www.instagram.com/onyango_bt/)" target="_blank" rel="noopener noreferrer" className="hover:text-orange-500 transition-colors"><Instagram size={20} /></a>            <a href="#" className="hover:text-orange-500 transition-colors"><Twitter size={20} /></a>
            <a href="#" className="hover:text-orange-500 transition-colors"><Youtube size={20} /></a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 text-center text-xs text-stone-600">
          &copy; {new Date().getFullYear()} Beatrice Onyango. All rights reserved. Built for the wild.
        </div>
      </footer>
    </div>
  );
};

export default App;