import { useState } from 'react';
import { Link } from 'react-router-dom';

function ImageCard({ src, index }: { src: string; index: number; key?: string }) {
  const [error, setError] = useState(false);

  return (
    <div className="relative w-72 md:w-[28rem] lg:w-[36rem] aspect-video flex-shrink-0 bg-[#1a1c23] border-[6px] border-gray-800 rounded-2xl md:rounded-3xl overflow-hidden shadow-xl shadow-brand-500/5 transition-transform duration-300 hover:scale-[1.03]">
      {!error && (
        <img
          src={src}
          alt={`HearIsai Screenshot ${index}`}
          className="w-full h-full object-cover"
          onError={() => setError(true)}
        />
      )}
      {error && (
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1c23] to-[#0f1115] flex flex-col items-center justify-center text-gray-500 p-6 text-center">
          <svg className="w-10 h-10 mb-3 opacity-30" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14 3h-4v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3z" />
          </svg>
          <span className="text-xs font-medium">Add image to:<br /><span className="text-brand-400">{src}</span></span>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const screenshots = [
    '/Image 1.png',
    '/Image 2.png',
    '/Image 3.png',
    '/Image 4.png'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden pt-32 pb-20 lg:pt-48 lg:pb-32">
        {/* Animated Background Blobs */}
        <div className="absolute top-0 -left-4 w-72 h-72 bg-brand-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-rose-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">

            {/* Text Content */}
            <div className="lg:col-span-6 text-center lg:text-left">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-brand-500/10 text-brand-400 font-medium text-sm mb-6 border border-brand-500/20">
                <span className="flex h-2 w-2 rounded-full bg-brand-500 mr-2"></span>
                100% Offline & Private
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-extrabold text-white tracking-tight mb-4 leading-[1.1]">
                Your Music.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-rose-600">Your Rules.</span>
              </h1>
              <div className="flex items-center justify-center lg:justify-start gap-2 mb-8">
                <span className="text-gray-500 font-medium tracking-wide text-sm uppercase">A product by</span>
                <span className="font-display font-bold text-gray-300 bg-white/5 px-3 py-1 rounded-full border border-white/10 shadow-sm text-sm tracking-wide">BeyondZero Studios</span>
              </div>
              <p className="mt-4 text-xl text-gray-400 mb-10 max-w-2xl mx-auto lg:mx-0">
                HearIsai is a lightning-fast offline music player designed to give you total control. No tracking, no uploads, just pure high-quality audio right from your device's folders.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 rounded-full font-semibold text-lg transition-transform hover:scale-105 shadow-[0_0_40px_rgba(255,255,255,0.1)] flex items-center justify-center gap-2 cursor-pointer">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.34 6.34l-5.69 5.69-1.41-1.42 5.69-5.69L12 1.5h8v8l-2.66-3.16zM6.66 17.66l5.69-5.69 1.41 1.42-5.69 5.69L12 22.5H4v-8l2.66 3.16z" /></svg>
                  Download App
                </button>
                <Link to="/policy" className="px-8 py-4 rounded-full font-semibold text-lg text-white border border-gray-700 hover:bg-gray-800 transition-colors inline-flex justify-center items-center">
                  Read Privacy Policy
                </Link>
              </div>
            </div>

            {/* App Mockup Graphic */}
            <div className="lg:col-span-6 mt-16 lg:mt-0 relative hidden sm:block">
              <div className="relative mx-auto w-[320px] h-[640px] bg-appbg rounded-[3rem] border-[8px] border-gray-800 shadow-2xl shadow-brand-500/10 overflow-hidden transform rotate-2 hover:rotate-0 transition-transform duration-500">
                {/* Notch */}
                <div className="absolute top-0 inset-x-0 h-6 bg-gray-800 rounded-b-3xl w-40 mx-auto z-20"></div>

                {/* App UI */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#1a1c23] to-appbg p-6 flex flex-col pt-12">
                  {/* Top Bar */}
                  <div className="flex justify-between items-center text-gray-400 mb-8">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7"></path></svg>
                    <span className="text-xs font-medium tracking-wider">NOW PLAYING</span>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"></path></svg>
                  </div>

                  {/* Album Art */}
                  <div className="w-full aspect-square bg-appbg rounded-2xl mb-8 shadow-2xl shadow-black/50 relative overflow-hidden group border border-gray-800 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors z-10"></div>
                    <svg className="w-32 h-32 text-brand-500 relative z-0" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14 3h-4v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3z" />
                    </svg>
                  </div>

                  {/* Track Info */}
                  <div className="mb-8 text-center">
                    <h3 className="text-white font-display text-2xl font-bold mb-1">Local Audio Track</h3>
                    <p className="text-brand-400 font-medium text-sm">/storage/emulated/0/Music</p>
                  </div>

                  {/* Progress */}
                  <div className="mb-8">
                    <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-brand-500 to-rose-500 w-2/3 rounded-full"></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-2 font-medium">
                      <span>2:14</span>
                      <span>3:45</span>
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="flex justify-between items-center px-4">
                    <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path></svg>
                    <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" /></svg>
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg shadow-white/10 text-gray-900 cursor-pointer transition-transform hover:scale-105">
                      <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                    </div>
                    <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" /></svg>
                    <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* App Gallery Section */}
      <div className="py-20 bg-appbg relative overflow-hidden">
        <div className="text-center mb-12 relative z-10 px-4">
          <h2 className="text-brand-400 font-semibold tracking-wide uppercase text-sm mb-2">Beautiful Interface</h2>
          <p className="font-display text-3xl md:text-4xl font-bold text-white">Experience Your Music</p>
        </div>

        {/* Marquee Scroll Container */}
        <div className="flex overflow-hidden relative group w-full">
          {/* Fade Gradients for smooth edges */}
          <div className="absolute inset-y-0 left-0 w-12 md:w-32 bg-gradient-to-r from-appbg to-transparent z-10 pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-12 md:w-32 bg-gradient-to-l from-appbg to-transparent z-10 pointer-events-none"></div>

          {/* Scrolling Track (Paused on hover) */}
          <div className="flex w-[max-content] animate-scroll hover:[animation-play-state:paused]">

            {/* First Set of Images */}
            <div className="flex gap-6 md:gap-10 pr-6 md:pr-10">
              {screenshots.map((src, i) => (
                <ImageCard key={`first-${i}`} src={src} index={i + 1} />
              ))}
            </div>

            {/* Second Set (Duplicate for seamless infinite loop) */}
            <div className="flex gap-6 md:gap-10 pr-6 md:pr-10" aria-hidden="true">
              {screenshots.map((src, i) => (
                <ImageCard key={`second-${i}`} src={src} index={i + 1} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-[#12141a] py-24 relative border-t border-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-brand-400 font-semibold tracking-wide uppercase text-sm mb-2">Core Features</h2>
            <p className="font-display mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
              Designed for Privacy & Performance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="bg-appbg p-8 rounded-3xl border border-gray-800/80 hover:border-brand-500/50 transition-colors group">
              <div className="w-12 h-12 bg-[#1a1c23] rounded-2xl flex items-center justify-center mb-6 text-brand-400 group-hover:bg-brand-500 group-hover:text-white transition-colors shadow-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Absolute Privacy</h3>
              <p className="text-gray-400 text-sm leading-relaxed">No data collection, storage, or transmission. Your personal information and listening habits stay completely on your device.</p>
            </div>

            {/* Feature 2 */}
            <div className="bg-appbg p-8 rounded-3xl border border-gray-800/80 hover:border-rose-500/50 transition-colors group">
              <div className="w-12 h-12 bg-[#1a1c23] rounded-2xl flex items-center justify-center mb-6 text-rose-400 group-hover:bg-rose-500 group-hover:text-white transition-colors shadow-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"></path></svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Folder Selection (SAF)</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Uses Android's secure Storage Access Framework. You explicitly grant access only to the folders containing your music.</p>
            </div>

            {/* Feature 3 */}
            <div className="bg-appbg p-8 rounded-3xl border border-gray-800/80 hover:border-brand-500/50 transition-colors group">
              <div className="w-12 h-12 bg-[#1a1c23] rounded-2xl flex items-center justify-center mb-6 text-brand-400 group-hover:bg-brand-500 group-hover:text-white transition-colors shadow-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Smart Notifications</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Seamless playback controls right from your lock screen or notification tray, processed entirely on-device.</p>
            </div>

            {/* Feature 4 */}
            <div className="bg-appbg p-8 rounded-3xl border border-gray-800/80 hover:border-rose-500/50 transition-colors group">
              <div className="w-12 h-12 bg-[#1a1c23] rounded-2xl flex items-center justify-center mb-6 text-rose-400 group-hover:bg-rose-500 group-hover:text-white transition-colors shadow-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M5.52 19c.64-2.2 1.84-3.32 3-3.32h5c1.16 0 2.36 1.12 3 3.32M12 11a4 4 0 100-8 4 4 0 000 8z M12 15a4 4 0 01-4-4h8a4 4 0 01-4 4z"></path><path d="M3 21l18-18"></path></svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">100% Offline</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Core functionality works completely without an internet connection. Enjoy your local music anywhere, anytime.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
