import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, Upload, Layers, ShoppingBag } from "lucide-react";

// --- Components ---

// 1. Navigation Header
const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-brand-dark/50 backdrop-blur-md supports-[backdrop-filter]:bg-brand-dark/50">
    <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Sparkles className="w-6 h-6 text-brand-accent" />
        <span className="text-lg font-semibold text-white tracking-tight">
          AuraCreate.
        </span>
      </div>
      <div className="flex items-center gap-6">
        <Link href="#" className="text-sm text-zinc-400 hover:text-white transition">
          How it works
        </Link>
        <Link href="#" className="text-sm text-zinc-400 hover:text-white transition">
          Pricing
        </Link>
        <Link
          href="#"
          className="text-sm bg-brand-accent text-brand-dark px-4 py-2 rounded-full font-medium hover:bg-brand-accent-muted transition"
        >
          Get Started
        </Link>
      </div>
    </div>
  </nav>
);

// 2. Hero Section with Transformation Visual
const Hero = () => (
  <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <div>
          <div className="inline-flex items-center gap-2 border border-brand-accent/30 bg-brand-accent/5 px-3 py-1 rounded-full text-brand-accent text-sm mb-6">
            <Sparkles className="w-4 h-4" />
            <span>The new standard for e-commerce visuals</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight tracking-tighter mb-6">
            Turn product shots into <span className="text-brand-accent relative">market-ready ads.</span>
          </h1>
          <p className="text-lg text-zinc-400 mb-8 max-w-xl leading-relaxed">
            Stop scheduling expensive photoshoots. Upload your product, describe the scene, and let AI generate stunning, platform-optimized visuals in seconds.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-brand-accent text-brand-dark px-8 py-4 rounded-full font-bold text-lg hover:bg-brand-accent-muted transition flex items-center gap-2 group">
              Start Creating Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 rounded-full font-bold text-lg text-white border border-white/20 hover:bg-white/10 transition">
              View Examples
            </button>
          </div>
        </div>

        {/* Right Visual - The Transformation Demo */}
        <div className="relative">
          {/* Decorative gradient blob behind image */}
          <div className="absolute -inset-4 bg-gradient-to-tr from-brand-accent/20 to-brand-slate/20 rounded-[3rem] blur-3xl -z-10 opacity-70"></div>
          
          <div className="bg-brand-charcoal/80 border border-white/10 rounded-3xl p-4 backdrop-blur-sm shadow-2xl relative overflow-hidden">
            <div className="grid grid-cols-5 gap-4 h-[500px]">
              
              {/* Input Side (2 cols) */}
              <div className="col-span-2 flex flex-col gap-4 h-full">
                <div className="bg-black/40 rounded-2xl p-4 flex-1 border border-white/5 flex flex-col justify-center items-center text-center relative group overflow-hidden">
                  {/* Placeholder for Input Image */}
                  <div className="w-32 h-32 bg-zinc-800 rounded-lg mb-4 flex items-center justify-center relative z-10">
                    {/* Replace with actual product image */}
                    <ShoppingBag className="w-10 h-10 text-zinc-500"/>
                  </div>
                  <p className="text-zinc-500 text-sm relative z-10">1. Input Product</p>
                  
                  {/* Subtle hover effect */}
                  <div className="absolute inset-0 bg-brand-accent/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>

                <div className="bg-black/40 rounded-2xl p-4 border border-white/5 relative group overflow-hidden">
                   <p className="text-zinc-500 text-xs uppercase tracking-wider mb-2">2. Prompt</p>
                   <p className="text-white text-sm leading-snug italic">
                    "A luxurious serum bottle on a mossy stone pedestal in a dewy, sunlit rainforest. Cinematic lighting."
                   </p>
                   <div className="absolute inset-0 bg-brand-accent/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
              </div>

              {/* Center Processor */}
              <div className="col-span-1 flex flex-col items-center justify-center">
                <div className="w-12 h-12 bg-brand-accent rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.4)] relative z-20">
                  <Sparkles className="w-6 h-6 text-brand-dark animate-pulse" />
                </div>
                <div className="h-full w-px bg-gradient-to-b from-transparent via-brand-accent/50 to-transparent absolute z-10"></div>
              </div>

              {/* Output Side (2 cols) */}
              <div className="col-span-2 h-full">
                <div className="bg-black/40 rounded-2xl h-full border border-brand-accent/20 relative overflow-hidden group">
                  {/* Placeholder for Generated Result */}
                  {/* In real use: <Image src="/generated-result.jpg" fill className="object-cover" ...> */}
                  <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-black flex items-end p-6">
                     {/* Simulating the result image background */}
                     <div className="absolute inset-0 opacity-60 bg-[url('https://images.unsplash.com/photo-1530073039494-4c4439811125?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center grayscale-[30%]"></div>
                     {/* Simulating the placed product */}
                     <div className="absolute inset-0 flex items-center justify-center">
                         <div className="w-40 h-40 bg-zinc-800/80 backdrop-blur-md rounded-xl shadow-2xl flex items-center justify-center border border-white/10">
                            <ShoppingBag className="w-16 h-16 text-brand-accent shadow-sm"/>
                         </div>
                     </div>

                     <div className="relative z-10">
                        <p className="text-white font-medium">Market-Ready Result</p>
                        <p className="text-brand-accent text-sm">Instagram Portrait (4:5)</p>
                     </div>
                  </div>
                  {/* Shine effect on hover */}
                  <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 ease-in-out"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// 3. How it Works Steps
const Steps = () => {
  const steps = [
    {
      icon: Upload,
      title: "1. Upload Product",
      desc: "Upload a clean shot of your product. Remove the background automatically or keep it.",
    },
    {
      icon: Layers,
      title: "2. Describe Scene",
      desc: "Tell the AI the vibe. 'Placement on marble counter, morning light, luxury bathroom.'",
    },
    {
      icon: ShoppingBag,
      title: "3. Download & Sell",
      desc: "Get high-resolution, perfectly lit images ready for Shopify, Amazon, or Ads Manager.",
    },
  ];

  return (
    <section className="py-24 relative z-10 border-t border-white/5 bg-brand-dark/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl lg:text-4xl font-bold text-white text-center mb-16 tracking-tight">
          Studio quality, without the studio.
        </h2>
        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 bg-brand-charcoal border border-brand-accent/20 rounded-2xl flex items-center justify-center mb-6 group-hover:border-brand-accent/60 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.15)] transition-all duration-300">
                <step.icon className="w-7 h-7 text-brand-accent" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {step.title}
              </h3>
              <p className="text-zinc-400 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 4. Feature Highlight (Bento Grid Style)
const Features = () => (
  <section className="py-32 relative z-10">
    <div className="max-w-7xl mx-auto px-6">
       <div className="mb-16 max-w-2xl">
          <h2 className="text-3xl lg:text-4xl font-bold text-white tracking-tight mb-4">
            Engineered for brand growth.
          </h2>
          <p className="text-zinc-400 text-lg">We didn't just build an image generator; we built a workflow tool for modern commerce.</p>
       </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[300px]">
        {/* Large Feature Box */}
        <div className="md:col-span-2 row-span-1 md:row-span-2 bg-brand-charcoal/80 border border-white/10 rounded-3xl p-8 backdrop-blur-sm overflow-hidden relative group">
          <div className="relative z-10 h-full flex flex-col justify-between">
             <div>
                <h3 className="text-2xl font-bold text-white mb-2">Contextual Product Placement</h3>
                <p className="text-zinc-400 max-w-md">Our AI understands physics and lighting. It doesn't just paste your product; it integrates it realistically into any environment you describe.</p>
             </div>
             {/* Visual cue for the feature */}
             <div className="mt-8 flex gap-4">
                <div className="h-32 w-full bg-zinc-900/50 rounded-xl border border-white/5 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=500')] bg-cover opacity-50 grayscale"></div>
                   <div className="absolute bottom-4 left-4 bg-brand-accent/80 text-brand-dark text-xs font-bold px-2 py-1 rounded">Before: Flat lay</div>
                </div>
                <div className="h-32 w-full bg-zinc-900/50 rounded-xl border border-brand-accent/30 relative overflow-hidden shadow-[0_0_20px_rgba(212,175,55,0.1)]">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=500')] bg-cover opacity-80"></div>
                   <div className="absolute bottom-4 left-4 bg-brand-accent text-brand-dark text-xs font-bold px-2 py-1 rounded">After: Lifestyle</div>
                </div>
             </div>
          </div>
          {/* Subtle background gradient animation */}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        </div>

        {/* Smaller Box 1 */}
        <div className="bg-brand-charcoal/80 border border-white/10 rounded-3xl p-8 backdrop-blur-sm relative group overflow-hidden">
          <h3 className="text-xl font-bold text-white mb-2">Platform Aspect Ratios</h3>
          <p className="text-zinc-400 text-sm mb-6">Generate instantly for Reels (9:16), Feeds (4:5), or Web banners (16:9).</p>
           <div className="flex gap-2 justify-center items-end h-24 opacity-50 group-hover:opacity-100 transition-opacity">
             <div className="w-8 h-12 bg-zinc-700 rounded-sm border border-brand-accent/50"></div>
             <div className="w-10 h-10 bg-zinc-700 rounded-sm border border-brand-accent/50"></div>
             <div className="w-16 h-9 bg-zinc-700 rounded-sm border border-brand-accent/50"></div>
           </div>
        </div>

        {/* Smaller Box 2 */}
        <div className="bg-brand-charcoal/80 border border-white/10 rounded-3xl p-8 backdrop-blur-sm relative group overflow-hidden">
          <h3 className="text-xl font-bold text-white mb-2">Brand Consistency</h3>
          <p className="text-zinc-400 text-sm mb-6">Save your favorite lighting setups and environments to maintain a cohesive feed.</p>
          <div className="absolute -right-4 -bottom-4 text-brand-accent/10">
             <Sparkles className="w-32 h-32" />
          </div>
        </div>

      </div>
    </div>
  </section>
);


// 5. Final Call to Action
const CTA = () => (
  <section className="py-32 relative z-10 overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-accent/10 -z-10"></div>
    <div className="max-w-4xl mx-auto px-6 text-center">
      <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tight mb-8 leading-tight">
        Ready to upgrade your <br/> brand's visual language?
      </h2>
      <p className="text-xl text-zinc-400 mb-10">
        Join forward-thinking brands creating faster, cheaper, and better visuals.
      </p>
      <button className="bg-brand-accent text-brand-dark px-10 py-5 rounded-full font-bold text-xl hover:bg-brand-accent-muted hover:scale-105 transition-all duration-300 shadow-[0_0_40px_rgba(212,175,55,0.3)]">
        Start Creating Now — For Free
      </button>
      <p className="text-zinc-500 text-sm mt-6">No credit card required. 10 free generations.</p>
    </div>
  </section>
);


// --- Main Page Component ---

export default function Home() {
  return (
    // The main container applies the premium noise background defined in tailwind.config.ts
    <main className="min-h-screen bg-brand-dark bg-premium-noise text-slate-200 relative antialiased selection:bg-brand-accent/30 selection:text-white font-sans">
      <Navbar />
      <Hero />
      <Steps />
      <Features />
      <CTA />
      
      {/* Footer Simple */}
      <footer className="py-8 border-t border-white/5 text-center text-zinc-600 text-sm relative z-10">
        <p>© {new Date().getFullYear()} AuraCreate AI. All rights reserved.</p>
      </footer>
    </main>
  );
}