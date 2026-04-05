import Link from 'next/link';
import Image from 'next/image';
import ConnectStore from '@/components/ConnectStore';
import Logo from '@/components/Logo';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 relative overflow-x-hidden selection:bg-indigo-100 selection:text-indigo-900 font-sans">
      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-indigo-100/40 rounded-full blur-[120px]" />
        <div className="absolute top-[20%] left-[-10%] w-[600px] h-[600px] bg-purple-100/40 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[20%] w-[500px] h-[500px] bg-pink-100/30 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-16 md:gap-20">
        {/* Navigation / Header */}
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center gap-3">
             <div className="relative">
               <Logo className="w-10 h-10" />
             </div>
             <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700">Lumina</span>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-indigo-600 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-indigo-600 transition-colors">How it works</a>
            <a href="#" className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-full transition-all shadow-lg shadow-slate-900/10">Get Started</a>
          </div>
        </div>

        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="text-left space-y-8">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 font-medium text-sm animate-fade-in-up">
              <span className="flex h-2 w-2 rounded-full bg-indigo-500 mr-2 animate-pulse"></span>
              The Future of Ecommerce Analytics
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
              Illuminate Your <br/>
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
                Hidden Revenue
              </span>
            </h1>
            
            <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
              Don't let sales slip through the cracks. Lumina uses advanced AI to uncover high-potential products buried in your data and tells you exactly how to make them shine.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <div className="relative w-full max-w-md">
                 <ConnectStore />
              </div>
            </div>
          </div>
          
          <div className="relative lg:h-[600px] w-full flex items-center justify-center perspective-1000">
             <div className="relative w-full h-full animate-float">
                <Image
                  src="/hero-dashboard.png"
                  alt="Lumina Dashboard Interface"
                  fill
                  className="object-contain drop-shadow-2xl transform rotate-y-12 hover:rotate-y-0 transition-transform duration-700 ease-out"
                  priority
                />
             </div>
             {/* Decor elements */}
             <div className="absolute top-1/4 right-0 w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl opacity-20 blur-2xl animate-pulse"></div>
          </div>
        </div>

        {/* Features Section */}
        <div id="features" className="w-full relative">
           <div className="text-center max-w-3xl mx-auto mb-12">
             <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">More than just analytics. <br/> It's <span className="text-indigo-600">intelligence.</span></h2>
             <p className="text-lg text-slate-600">We've reimagined how you interact with your store's data. No more spreadsheets, just insights.</p>
           </div>

           <div className="grid md:grid-cols-3 gap-8 relative z-10">
              {/* Card 1 */}
              <div className="group bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300 hover:-translate-y-2 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative h-48 w-full mb-8 flex items-center justify-center">
                  <div className="w-40 h-40 relative group-hover:scale-110 transition-transform duration-500">
                    <Image src="/feature-insight.png" alt="Hidden Gems" fill className="object-contain" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3 relative z-10">Gem Hunter</h3>
                <p className="text-slate-600 leading-relaxed relative z-10">
                  Lumina automatically flags products with high interest (views) but low commitment (sales), identifying your biggest missed opportunities.
                </p>
              </div>

              {/* Card 2 */}
              <div className="group bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300 hover:-translate-y-2 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative h-48 w-full mb-8 flex items-center justify-center">
                  <div className="w-40 h-40 relative group-hover:scale-110 transition-transform duration-500">
                    <Image src="/feature-ai.png" alt="AI Strategy" fill className="object-contain" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3 relative z-10">A.I. Strategist</h3>
                <p className="text-slate-600 leading-relaxed relative z-10">
                  Powered by GPT-4o, our strategist analyzes the data and prescribes specific, tactical moves to convert those views into revenue.
                </p>
              </div>

               {/* Card 3 */}
               <div className="group bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-pink-500/10 transition-all duration-300 hover:-translate-y-2 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-pink-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative h-48 w-full mb-8 flex items-center justify-center">
                  <div className="w-40 h-40 relative group-hover:scale-110 transition-transform duration-500">
                    <Image src="/feature-speed.png" alt="Rapid Launch" fill className="object-contain" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3 relative z-10">Velocity Launch</h3>
                <p className="text-slate-600 leading-relaxed relative z-10">
                  Zero configuration. Connect your store via secure OAuth and get your first actionable intelligence report in under 30 seconds.
                </p>
              </div>
           </div>
        </div>

        {/* Social Proof / Footer */}
        <div className="text-center py-12 border-t border-slate-200/60">
           <div className="flex flex-col items-center gap-6">
              <div className="flex -space-x-4">
                 {[1,2,3,4].map(i => (
                   <div key={i} className="w-12 h-12 rounded-full border-4 border-slate-50 bg-slate-200 overflow-hidden relative">
                     {/* Placeholder avatars - in production use real images */}
                     <div className={`absolute inset-0 bg-gradient-to-br ${i === 1 ? 'from-blue-400 to-indigo-500' : i === 2 ? 'from-purple-400 to-pink-500' : i === 3 ? 'from-orange-400 to-red-500' : 'from-green-400 to-teal-500'}`}></div>
                   </div>
                 ))}
                 <div className="w-12 h-12 rounded-full border-4 border-slate-50 bg-slate-900 flex items-center justify-center text-white font-bold text-xs relative z-10">
                   +2k
                 </div>
              </div>
              <div>
                <p className="text-slate-900 font-bold text-lg">Trusted by modern merchants</p>
                <p className="text-slate-500">Join the waitlist for early access</p>
              </div>
           </div>
           
           <div className="mt-20 flex flex-col sm:flex-row justify-center items-center gap-8 text-sm text-slate-400 font-medium">
              <span>© {new Date().getFullYear()} Lumina Intelligence</span>
              <span className="hidden sm:inline">•</span>
              <a href="#" className="hover:text-indigo-600">Privacy Policy</a>
              <a href="#" className="hover:text-indigo-600">Terms of Service</a>
           </div>
        </div>
      </div>
    </main>
  );
}
