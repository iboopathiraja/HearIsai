import { useEffect, useState } from 'react';
import { ShieldCheck, Lock, FolderKey, Share2, WifiOff, FileEdit, Mail, Shield } from 'lucide-react';

export default function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState('introduction');

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]');
      let currentSection = 'introduction';
      
      sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop <= 150) {
          currentSection = section.getAttribute('id') || 'introduction';
        }
      });
      
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 100,
        behavior: 'smooth'
      });
    }
  };

  const navItems = [
    { id: 'introduction', label: 'Introduction', icon: ShieldCheck },
    { id: 'commitment', label: 'Our Commitment', icon: Lock },
    { id: 'access', label: 'Data Access & Usage', icon: FolderKey },
    { id: 'sharing', label: 'Zero Data Sharing', icon: Share2 },
    { id: 'offline', label: 'Offline Functionality', icon: WifiOff },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'changes', label: 'Changes to Policy', icon: FileEdit },
    { id: 'contact', label: 'Contact Us', icon: Mail },
  ];

  return (
    <div className="min-h-screen pt-32 pb-24 relative">
      <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-brand-900/10 via-brand-900/5 to-transparent pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-brand-500/10 text-brand-400 font-medium text-sm mb-6 border border-brand-500/20">
            <ShieldCheck className="w-4 h-4 mr-2" />
            Legal & Privacy
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-white mb-6 tracking-tight">Privacy Policy</h1>
          <p className="text-xl text-gray-400">
            Last updated: <span className="text-gray-200">July 15, 2026</span>
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-start">
          
          {/* Sidebar Navigation */}
          <div className="lg:w-1/4 lg:sticky lg:top-32 w-full hidden md:block">
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left ${
                    activeSection === item.id 
                      ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20' 
                      : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <item.icon className={`w-4 h-4 ${activeSection === item.id ? 'text-brand-400' : 'text-gray-500'}`} />
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Policy Content */}
          <div className="lg:w-3/4 w-full">
            <div className="bg-[#1a1c23]/80 backdrop-blur-xl border border-gray-800/80 rounded-3xl p-8 md:p-12 shadow-2xl">
              <div className="prose prose-invert prose-brand max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:tracking-tight prose-a:text-brand-400 hover:prose-a:text-brand-300 prose-p:text-gray-300 prose-li:text-gray-300">
                
                <section id="introduction" className="scroll-mt-32 pb-10 border-b border-gray-800/50 mb-10">
                  <h2 className="flex items-center gap-3 text-2xl text-white mt-0">
                    <ShieldCheck className="text-brand-500 w-6 h-6" />
                    1. Introduction
                  </h2>
                  <p>Welcome to HearIsai. We are committed to providing a premium, high-fidelity music experience while maintaining the highest standards of user privacy. HearIsai is designed as an offline-first music player, meaning your data stays where it belongs: with you.</p>
                </section>

                <section id="commitment" className="scroll-mt-32 pb-10 border-b border-gray-800/50 mb-10">
                  <h2 className="flex items-center gap-3 text-2xl text-white">
                    <Lock className="text-brand-500 w-6 h-6" />
                    2. Our Commitment to Your Privacy
                  </h2>
                  <p>Your privacy is not just a feature; it is our foundation. HearIsai does not collect, store, transmit, or share any personal information. We do not use trackers, we do not show advertisements, and we do not have accounts.</p>
                </section>

                <section id="access" className="scroll-mt-32 pb-10 border-b border-gray-800/50 mb-10">
                  <h2 className="flex items-center gap-3 text-2xl text-white">
                    <FolderKey className="text-brand-500 w-6 h-6" />
                    3. Data Access & Usage
                  </h2>
                  <p>To provide a seamless music experience, HearIsai requires specific permissions. Here is how we use them:</p>
                  
                  <h3 className="text-xl text-white mt-6 mb-2">Storage Access</h3>
                  <p className="mt-2 mb-4">HearIsai uses Android's Storage Access Framework (SAF) or Media Permissions to scan your device for audio files.</p>
                  <ul className="space-y-2 mb-6">
                    <li><strong>Scope:</strong> We only access the music folders you explicitly select.</li>
                    <li><strong>Purpose:</strong> To build your local library and play your songs.</li>
                    <li><strong>Privacy:</strong> No files are ever uploaded, moved, or modified without your action.</li>
                  </ul>

                  <h3 className="text-xl text-white mt-6 mb-2">Notification Access</h3>
                  <p className="mt-2 mb-4">We may request access to your notifications to provide advanced playback features.</p>
                  <ul className="space-y-2">
                    <li><strong>Purpose:</strong> To display media controls in your notification shade and lock screen, and to keep playback synchronized.</li>
                    <li><strong>Privacy:</strong> This data is processed in real-time on your device and is never stored or shared.</li>
                  </ul>
                </section>

                <section id="sharing" className="scroll-mt-32 pb-10 border-b border-gray-800/50 mb-10">
                  <h2 className="flex items-center gap-3 text-2xl text-white">
                    <Share2 className="text-brand-500 w-6 h-6" />
                    4. Zero Data Sharing
                  </h2>
                  <p>Because we do not collect your data, we have nothing to sell or share. HearIsai does not communicate with third-party servers, analytics providers, or data brokers.</p>
                </section>

                <section id="offline" className="scroll-mt-32 pb-10 border-b border-gray-800/50 mb-10">
                  <h2 className="flex items-center gap-3 text-2xl text-white">
                    <WifiOff className="text-brand-500 w-6 h-6" />
                    5. Offline Functionality
                  </h2>
                  <p>HearIsai is built to work completely offline. While the app may use a basic internet connection for system-level functions (like checking for app updates via the Play Store), your music library and listening habits are never transmitted over the internet.</p>
                </section>

                <section id="security" className="scroll-mt-32 pb-10 border-b border-gray-800/50 mb-10">
                  <h2 className="flex items-center gap-3 text-2xl text-white">
                    <Shield className="text-brand-500 w-6 h-6" />
                    6. Security
                  </h2>
                  <p>Since HearIsai operates locally on your device, the security of your music library is protected by your own device's security settings and Android's internal sandboxing.</p>
                </section>

                <section id="changes" className="scroll-mt-32 pb-10 border-b border-gray-800/50 mb-10">
                  <h2 className="flex items-center gap-3 text-2xl text-white">
                    <FileEdit className="text-brand-500 w-6 h-6" />
                    7. Changes to This Policy
                  </h2>
                  <p>We may update our Privacy Policy from time to time to reflect changes in Android requirements or new app features. Any updates will be posted clearly within this document.</p>
                </section>

                <section id="contact" className="scroll-mt-32">
                  <h2 className="flex items-center gap-3 text-2xl text-white">
                    <Mail className="text-brand-500 w-6 h-6" />
                    8. Contact Us
                  </h2>
                  <p>If you have any questions about our privacy practices or this player, please feel free to reach out.</p>
                  <div className="mt-6 p-6 bg-appbg rounded-2xl border border-gray-800 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-brand-500/10 flex items-center justify-center text-brand-400">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 m-0">Developer: <span className="text-white">Boopathi Raja, BeyondZero Studios</span></p>
                      <a href="mailto:boopathiraja.brk@gmail.com" className="text-lg font-medium text-white hover:text-brand-400 no-underline m-0">boopathiraja.brk@gmail.com</a>
                    </div>
                  </div>
                </section>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
