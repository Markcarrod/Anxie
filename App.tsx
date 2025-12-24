
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  PlayCircle, 
  Lock, 
  Star, 
  Bell, 
  Activity, 
  Check, 
  X as CloseIcon, 
  Smartphone,
  PhoneCall,
  AlertCircle,
  Calendar,
  Twitter,
  Instagram,
  Zap,
  Clock,
  ChevronLeft,
  Mail,
  MapPin,
  ExternalLink,
  Info
} from 'lucide-react';

// --- Types ---
type PageView = 'landing' | 'forecast' | 'rescue' | 'pricing' | 'science' | 'privacy-model' | 'user-stories' | 'crisis' | 'mission' | 'blog' | 'security' | 'contact' | 'privacy' | 'terms';

// --- Routing Helper ---
const getPathView = (): PageView => {
  const path = window.location.pathname.replace(/^\/|\/$/g, '');
  const validViews: PageView[] = ['landing', 'forecast', 'rescue', 'pricing', 'science', 'privacy-model', 'user-stories', 'crisis', 'mission', 'blog', 'security', 'contact', 'privacy', 'terms'];
  if (!path || !validViews.includes(path as PageView)) return 'landing';
  return (path as PageView);
};

// --- Utility Components ---

const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}: { 
  children?: React.ReactNode; 
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'; 
  className?: string; 
  [key: string]: any 
}) => {
  const base = "px-6 py-3 rounded-xl font-bold transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 relative overflow-hidden group";
  const variants = {
    primary: "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-900 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]",
    secondary: "bg-white text-slate-900 hover:bg-slate-100",
    outline: "border border-white/20 text-white hover:bg-white/5",
    ghost: "text-gray-300 hover:text-white"
  };
  
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {variant === 'primary' && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] pointer-events-none"></div>
      )}
    </button>
  );
};

const Section = ({ children, className = '', id = '' }: { children?: React.ReactNode, className?: string, id?: string }) => (
  <motion.section 
    id={id} 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className={`py-20 px-6 max-w-7xl mx-auto ${className}`}
  >
    {children}
  </motion.section>
);

const Badge = ({ children, color = 'cyan' }: { children?: React.ReactNode, color?: 'cyan' | 'purple' | 'red' }) => {
  const colors = {
    cyan: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    purple: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    red: "bg-red-500/10 text-red-400 border-red-500/20"
  };
  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold tracking-wider uppercase ${colors[color]}`}>
      {children}
    </span>
  );
};

// --- Modals ---

const DownloadModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[200] flex items-center justify-center px-6">
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }} 
          onClick={onClose}
          className="absolute inset-0 bg-slate-950/90 backdrop-blur-md" 
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.7, y: 80 }}
          animate={{ 
            opacity: 1, 
            scale: 1, 
            y: 0,
            transition: {
              type: "spring",
              damping: 18,
              stiffness: 220,
              mass: 0.8
            }
          }}
          exit={{ 
            opacity: 0, 
            scale: 0.9, 
            y: 20,
            transition: {
              duration: 0.2,
              ease: "easeIn"
            }
          }}
          className="relative glass rounded-[2.5rem] w-full max-w-lg p-10 border border-white/10 text-center shadow-2xl"
        >
          <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-white/5 rounded-full transition-colors">
            <CloseIcon className="w-6 h-6 text-slate-400" />
          </button>
          
          <div className="w-20 h-20 rounded-3xl bg-cyan-500/20 flex items-center justify-center text-cyan-400 mx-auto mb-8 shadow-2xl">
            <Shield className="fill-current w-10 h-10" />
          </div>
          
          <h2 className="text-4xl font-black text-white mb-4 tracking-tighter">Start Your 14-Day Free Trial</h2>
          <p className="text-slate-400 text-lg mb-10 font-medium leading-snug">Download the AnxiShield app to unlock predictive analytics and biometric alerts.</p>
          
          <div className="flex flex-col gap-6 items-center">
            <a href="#" className="block hover:scale-105 transition-transform active:scale-95">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" 
                alt="Download on the App Store" 
                className="h-14"
              />
            </a>
            
            <a href="#" className="block hover:scale-105 transition-transform active:scale-95">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" 
                alt="Get it on Google Play" 
                className="h-14"
              />
            </a>
          </div>
          
          <p className="mt-10 text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">Secure & Encrypted • HIPAA Compliant</p>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

// --- Content Components ---

const PhoneMockup = () => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1.2, ease: "easeOut" }}
    className="relative mx-auto lg:mx-0 w-full max-w-[340px]"
  >
    <div className="absolute -inset-10 bg-cyan-500/10 blur-[100px] rounded-full animate-pulse"></div>
    <div className="relative border-[12px] border-slate-900 rounded-[3.5rem] bg-slate-950 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] aspect-[9/19] overflow-hidden">
      <div className="h-7 w-full bg-slate-900 flex justify-between px-8 pt-2 items-center text-[10px] text-white/30">
        <span>9:41</span>
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full border border-white/20"></div>
          <div className="w-3 h-3 rounded-full border border-white/20"></div>
        </div>
      </div>
      
      <div className="p-6 relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-2xl rounded-full"></div>
        <h3 className="text-white text-xl font-bold mb-1">Your 14-Day Forecast</h3>
        <p className="text-cyan-400 text-[10px] font-bold uppercase tracking-wider mb-6">Confidence Score: 94%</p>
        
        <div className="h-44 bg-cyan-500/5 rounded-2xl border border-cyan-500/10 p-4 flex items-end justify-between gap-1 relative overflow-hidden group">
          {[30, 45, 25, 80, 55, 30, 40, 20, 35, 60].map((h, i) => (
            <motion.div 
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ delay: 0.8 + i * 0.05, duration: 0.6 }}
              className={`w-2 rounded-t-sm ${h > 70 ? 'bg-red-400 shadow-[0_0_10px_rgba(248,113,113,0.5)]' : 'bg-cyan-500/40'}`}
            />
          ))}
        </div>

        <div className="mt-6 bg-white/5 rounded-2xl p-4 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-red-500/20 rounded-lg">
              <Bell className="text-red-400 w-4 h-4 animate-bounce" />
            </div>
            <div>
              <p className="text-white text-xs font-bold">Upcoming Alert</p>
              <p className="text-slate-400 text-[10px] mt-1">Biometrics indicating onset. Predicted at 2:15 PM.</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 w-full h-20 border-t border-white/5 flex justify-around items-center px-4 bg-slate-950/90 backdrop-blur">
        <Shield className="text-cyan-400 w-5 h-5" />
        <Activity className="text-slate-600 w-5 h-5" />
        <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center shadow-lg -translate-y-4 border-4 border-slate-950">
            <Zap className="text-slate-900 w-5 h-5 fill-current" />
        </div>
        <Calendar className="text-slate-600 w-5 h-5" />
        <Smartphone className="text-slate-600 w-5 h-5" />
      </div>
    </div>
  </motion.div>
);

const FeatureCard = ({ icon: Icon, title, description, badge, badgeColor, delay = 0, onClick }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.6 }}
    whileHover={{ y: -8, scale: 1.02 }}
    onClick={onClick}
    className="glass rounded-[2.5rem] p-8 group transition-all relative overflow-hidden cursor-pointer"
  >
    <div className="absolute -right-8 -top-8 w-24 h-24 bg-cyan-500/5 blur-3xl rounded-full group-hover:bg-cyan-500/10 transition-colors"></div>
    <div className="flex justify-between items-start mb-8">
      <div className={`p-4 rounded-2xl bg-slate-900 group-hover:bg-cyan-500/20 border border-white/5 group-hover:border-cyan-500/50 transition-all duration-500`}>
        <Icon className="w-8 h-8 text-cyan-400 group-hover:scale-110 transition-transform" />
      </div>
      {badge && <Badge color={badgeColor}>{badge}</Badge>}
    </div>
    <h3 className="text-2xl font-black text-white mb-4 leading-tight">{title}</h3>
    <p className="text-slate-400 leading-relaxed font-medium">{description}</p>
  </motion.div>
);

const PricingCard = ({ isPremium, onStartTrial }: { isPremium?: boolean, onStartTrial: () => void }) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className={`glass rounded-[3rem] p-10 relative overflow-hidden flex flex-col h-full border-t-0 ${isPremium ? 'border-2 border-cyan-400/30 ring-4 ring-cyan-400/5 bg-gradient-to-b from-cyan-400/10 to-transparent' : 'border border-white/5'}`}
    >
      {isPremium && (
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600"></div>
      )}
      <div className="mb-12">
        <div className="flex justify-between items-start mb-6">
            <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center ${isPremium ? 'bg-cyan-500/20' : 'bg-slate-800'}`}>
                {isPremium ? <Zap className="text-cyan-400 w-8 h-8 fill-current" /> : <Shield className="text-slate-400 w-8 h-8" />}
            </div>
            {isPremium && <Badge color="cyan">Limited Offer</Badge>}
        </div>
        <h3 className="text-3xl font-black text-white mb-2">{isPremium ? 'Premium Shield' : 'Basic Care'}</h3>
        <p className="text-slate-500 text-sm mb-6">{isPremium ? 'Complete 14-day predictive protection' : 'Essential immediate relief tools'}</p>
        <div className="flex items-baseline gap-2">
          <span className="text-6xl font-black text-white tracking-tighter">{isPremium ? '$39.99' : '$0'}</span>
          <span className="text-slate-400 font-bold">/year</span>
        </div>
        {isPremium && (
            <div className="mt-4 flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-3 py-1.5 w-fit">
                <Clock className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400 text-xs font-black uppercase tracking-wider">14-DAY FREE TRIAL INCLUDED</span>
            </div>
        )}
      </div>
      <ul className="space-y-6 mb-12 flex-1">
        {(isPremium 
          ? ['AI-Powered 14-Day Forecasts', 'Biometric Risk Alerts', '15-min Advanced Warnings', 'Personalized Crisis Scripts', 'HealthKit & HRV Integration'] 
          : ['Unlimited Shield Mode', 'Deep Breathing Visualizer', '3 Basic Grounding Tools', 'Encrypted Journaling']
        ).map((feat, i) => (
          <li key={i} className="flex items-start gap-4">
            <div className={`mt-1 p-1 rounded-full ${isPremium ? 'bg-cyan-400/20' : 'bg-slate-800'}`}>
              <Check className={`w-3.5 h-3.5 ${isPremium ? 'text-cyan-400' : 'text-slate-400'}`} />
            </div>
            <span className={`text-sm ${isPremium ? 'text-white font-bold' : 'text-slate-400 font-medium'}`}>{feat}</span>
          </li>
        ))}
      </ul>
      <Button onClick={onStartTrial} variant={isPremium ? 'primary' : 'outline'} className="w-full py-5 text-xl">
        {isPremium ? 'Start 14-Day Free Trial' : 'Download Free App'}
      </Button>
      <p className="text-center text-slate-500 text-[10px] mt-4 font-bold uppercase tracking-widest">Rolling 14-Day Prediction Access</p>
    </motion.div>
  );
};

// --- Page Content Maps ---

const SubPageWrapper = ({ title, children, onBack, onStartTrial }: { title: string, children: React.ReactNode, onBack: () => void, onStartTrial: () => void }) => (
  <motion.div 
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    className="min-h-screen pt-32 pb-20"
  >
    <div className="max-w-4xl mx-auto px-6">
      <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors mb-12 group">
        <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        <span className="font-bold uppercase tracking-widest text-xs">Back to Home</span>
      </button>
      
      <h1 className="text-5xl md:text-7xl font-black text-white mb-12 tracking-tighter leading-tight">{title}</h1>
      
      <div className="glass rounded-[3rem] p-8 md:p-12 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="relative z-10 space-y-8 text-slate-300 text-lg leading-relaxed font-medium">
          {children}
        </div>
      </div>
      
      <div className="mt-16 flex flex-col md:flex-row items-center justify-between gap-8 p-12 glass rounded-[3rem] border-cyan-500/20">
        <div>
          <h3 className="text-3xl font-black text-white mb-2">Ready to find your calm?</h3>
          <p className="text-slate-400">Unlock every feature with our 14-day full access trial.</p>
        </div>
        <Button onClick={onStartTrial} className="py-5 px-10 text-xl">Start 14-Day Trial</Button>
      </div>
    </div>
  </motion.div>
);

// --- App Component ---

const App: React.FC = () => {
  const [view, setView] = useState<PageView>(getPathView());
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  const openTrial = () => setIsDownloadModalOpen(true);
  
  // Handle sync with URL changes (back/forward)
  useEffect(() => {
    const handlePopState = () => {
      setView(getPathView());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const [showCrisisBanner, setShowCrisisBanner] = useState(true);

  const navigate = (v: PageView) => {
    const path = v === 'landing' ? '/' : `/${v}`;
    window.history.pushState({}, '', path);
    setView(v);
    window.scrollTo(0, 0);
  };

  const renderContent = () => {
    switch (view) {
      case 'landing':
        return (
          <>
            {/* Hero Section */}
            <Section className="relative pt-12 lg:pt-28 lg:pb-40">
              <div className="grid lg:grid-cols-2 gap-20 items-center">
                <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }}>
                  <Badge color="cyan">14-Day Free Predictive Protection</Badge>
                  <h1 className="text-6xl md:text-8xl font-black leading-[0.95] tracking-tighter text-white mt-8 mb-10">
                    Panic is <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-500">Predictable.</span>
                  </h1>
                  <p className="text-2xl text-slate-400 max-w-xl leading-relaxed mb-12 font-medium">
                    See high-risk moments up to <span className="text-white font-bold">14 days ahead</span>. Reclaim your confidence with AI-driven foresight.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-5">
                    <Button onClick={openTrial} className="py-5 px-10 text-xl shadow-xl">Start 14-Day Trial</Button>
                    <Button onClick={() => navigate('science')} variant="outline" className="py-5 px-10 text-xl group border-2">
                      <PlayCircle className="group-hover:text-cyan-400 transition-colors w-6 h-6" />
                      Our Science
                    </Button>
                  </div>
                </motion.div>
                <PhoneMockup />
              </div>
            </Section>

            {/* Features Preview */}
            <Section id="features">
              <div className="text-center max-w-3xl mx-auto mb-20">
                <Badge color="purple">The AnxiShield Ecosystem</Badge>
                <h2 className="text-5xl md:text-7xl font-black mb-8 mt-4 tracking-tighter">Your Calm, <br />Systematized.</h2>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <FeatureCard 
                  icon={Activity} 
                  title="14-Day Forecast" 
                  description="Proprietary AI maps your biometric risk windows two weeks out." 
                  onClick={() => navigate('forecast')}
                />
                <FeatureCard 
                  icon={Shield} 
                  title="Rescue Mode" 
                  description="Clinical-grade grounding techniques for immediate relief." 
                  onClick={() => navigate('rescue')}
                />
                <FeatureCard 
                  icon={Lock} 
                  title="Privacy Model" 
                  description="Zero-knowledge encryption for your sensitive data." 
                  onClick={() => navigate('privacy-model')}
                />
              </div>
            </Section>

            {/* Pricing Section - Quick View */}
            <Section id="pricing-preview">
              <div className="text-center mb-24">
                  <Badge color="cyan">14-Day Free Trial</Badge>
                  <h2 className="text-5xl md:text-7xl font-black mb-8 mt-4 tracking-tighter">Invest in Your Peace.</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
                <PricingCard onStartTrial={openTrial} />
                <PricingCard isPremium onStartTrial={openTrial} />
              </div>
            </Section>
          </>
        );

      case 'pricing':
        return (
          <SubPageWrapper title="Simple, Transparent Pricing" onBack={() => navigate('landing')} onStartTrial={openTrial}>
            <div className="text-center mb-16">
              <p className="text-xl text-slate-400">All plans start with a full 14-day free trial of our Premium features. No stress, cancel any time.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-10">
              <PricingCard onStartTrial={openTrial} />
              <PricingCard isPremium onStartTrial={openTrial} />
            </div>
            <div className="mt-16 space-y-8">
              <h3 className="text-2xl font-black text-white">Compare Plans</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="py-4 font-black text-slate-500 uppercase text-xs tracking-widest">Feature</th>
                      <th className="py-4 font-black text-white uppercase text-xs tracking-widest">Basic</th>
                      <th className="py-4 font-black text-cyan-400 uppercase text-xs tracking-widest">Premium</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    <tr className="border-b border-white/5">
                      <td className="py-4 font-bold text-white">Shield Rescue Mode</td>
                      <td className="py-4 text-slate-400"><Check className="w-4 h-4" /></td>
                      <td className="py-4 text-cyan-400"><Check className="w-4 h-4" /></td>
                    </tr>
                    <tr className="border-b border-white/5">
                      <td className="py-4 font-bold text-white">Clinical Breathing Tools</td>
                      <td className="py-4 text-slate-400"><Check className="w-4 h-4" /></td>
                      <td className="py-4 text-cyan-400"><Check className="w-4 h-4" /></td>
                    </tr>
                    <tr className="border-b border-white/5">
                      <td className="py-4 font-bold text-white">14-Day Predictive Forecast</td>
                      <td className="py-4 text-slate-500"><CloseIcon className="w-4 h-4" /></td>
                      <td className="py-4 text-cyan-400"><Check className="w-4 h-4" /></td>
                    </tr>
                    <tr className="border-b border-white/5">
                      <td className="py-4 font-bold text-white">HRV Biometric Monitoring</td>
                      <td className="py-4 text-slate-500"><CloseIcon className="w-4 h-4" /></td>
                      <td className="py-4 text-cyan-400"><Check className="w-4 h-4" /></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </SubPageWrapper>
        );

      case 'forecast':
        return (
          <SubPageWrapper title="14-Day Forecast" onBack={() => navigate('landing')} onStartTrial={openTrial}>
            <div className="flex items-center gap-6 p-6 bg-cyan-500/10 rounded-3xl border border-cyan-500/20 mb-8">
              <Calendar className="w-12 h-12 text-cyan-400 flex-shrink-0" />
              <p className="text-white font-bold">Plan your life around your peace of mind, not your panic.</p>
            </div>
            <p>Our flagship 14-Day Forecast is powered by <strong>NeuroPredict ML</strong>, an algorithm trained on millions of biometric markers correlated with environmental stressors.</p>
            <h3 className="text-2xl font-black text-white">How it Works</h3>
            <ul className="space-y-4 list-disc pl-6">
              <li><strong>Baseline Analysis:</strong> The first 7 days of the trial are dedicated to establishing your biometric baseline.</li>
              <li><strong>Pattern Recognition:</strong> Our AI identifies subtle shifts in HRV (Heart Rate Variability) and respiratory rate that precede high-anxiety windows.</li>
              <li><strong>External Correlation:</strong> We optionally integrate with your calendar and local weather to see how meetings or barometric pressure affect your symptoms.</li>
              <li><strong>Rolling Window:</strong> Every morning, you get a "Confidence Map" of the next 14 days, highlighting times of peak risk.</li>
            </ul>
          </SubPageWrapper>
        );

      case 'rescue':
        return (
          <SubPageWrapper title="Rescue Mode" onBack={() => navigate('landing')} onStartTrial={openTrial}>
            <div className="flex items-center gap-6 p-6 bg-red-500/10 rounded-3xl border border-red-500/20 mb-8">
              <Zap className="w-12 h-12 text-red-400 flex-shrink-0" />
              <p className="text-white font-bold">Emergency tools designed to work in under 120 seconds.</p>
            </div>
            <p>Rescue Mode is a distraction-free, high-contrast interface designed specifically for use during active panic attacks or high-anxiety episodes.</p>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
                <h4 className="text-xl font-black text-white mb-4">5-4-3-2-1 Grounding</h4>
                <p className="text-sm">A guided visual experience that forces your brain to switch from "Internal Threat" to "External Environment."</p>
              </div>
              <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
                <h4 className="text-xl font-black text-white mb-4">4-7-8 Breathing</h4>
                <p className="text-sm">Haptic-guided breathing that physically lowers your heart rate by activating the vagus nerve.</p>
              </div>
            </div>
            <p>Every session in Rescue Mode is encrypted and logged to help refine your future 14-day forecasts.</p>
          </SubPageWrapper>
        );

      case 'science':
        return (
          <SubPageWrapper title="Our Science" onBack={() => navigate('landing')} onStartTrial={openTrial}>
            <p>AnxiShield was founded by a team of clinical psychologists and data scientists with a singular goal: to make the invisible, visible.</p>
            <h3 className="text-2xl font-black text-white">The Biometric Signature</h3>
            <p>We focus heavily on <strong>Heart Rate Variability (HRV)</strong>. Clinical research shows that a significant drop in HRV often occurs 15-30 minutes before a subject subjectively feels "anxious." By detecting this drop early, we can intervene before a full panic attack develops.</p>
            <div className="flex gap-4 items-start p-6 bg-white/5 rounded-3xl">
              <Info className="w-6 h-6 text-cyan-400 mt-1" />
              <p className="text-sm italic">"Biometric forecasting represents the next frontier in cognitive behavioral therapy, allowing for real-time proactive intervention." — Dr. Alanna K., Clinical Advisor</p>
            </div>
          </SubPageWrapper>
        );

      case 'privacy-model':
        return (
          <SubPageWrapper title="Privacy Model" onBack={() => navigate('landing')} onStartTrial={openTrial}>
            <div className="flex items-center gap-6 p-6 bg-emerald-500/10 rounded-3xl border border-emerald-500/20 mb-8">
              <Lock className="w-12 h-12 text-emerald-400 flex-shrink-0" />
              <p className="text-white font-bold">Your mental health is your business. Period.</p>
            </div>
            <p>AnxiShield uses <strong>Zero-Knowledge Architecture</strong>. This means your personal notes, journal entries, and specific anxiety triggers are encrypted with a key that only stays on your device.</p>
            <ul className="space-y-4">
              <li className="flex gap-4"><Check className="text-cyan-400 w-5 h-5 flex-shrink-0" /> No data selling to third-party advertisers.</li>
              <li className="flex gap-4"><Check className="text-cyan-400 w-5 h-5 flex-shrink-0" /> Anonymized biometric processing for ML training.</li>
              <li className="flex gap-4"><Check className="text-cyan-400 w-5 h-5 flex-shrink-0" /> GDPR and HIPAA compliant infrastructure.</li>
            </ul>
          </SubPageWrapper>
        );

      case 'user-stories':
        return (
          <SubPageWrapper title="User Stories" onBack={() => navigate('landing')} onStartTrial={openTrial}>
            <div className="space-y-12">
              <div className="p-8 glass rounded-3xl border-white/10">
                <Star className="text-yellow-400 mb-4 fill-current" />
                <p className="text-xl italic mb-6">"Before AnxiShield, I never knew when it would hit. Now, I see my 'red zones' 14 days out. I actually went back to school because I felt in control again."</p>
                <p className="font-black text-white">— Marcus L., Designer</p>
              </div>
              <div className="p-8 glass rounded-3xl border-white/10">
                <Star className="text-yellow-400 mb-4 fill-current" />
                <p className="text-xl italic mb-6">"The 15-minute warning saved me in a grocery store. I got to my car, used Rescue Mode, and drove home calm. This app is a literal lifesaver."</p>
                <p className="font-black text-white">— Elena R., Teacher</p>
              </div>
            </div>
          </SubPageWrapper>
        );

      case 'crisis':
        return (
          <SubPageWrapper title="Crisis Support" onBack={() => navigate('landing')} onStartTrial={openTrial}>
            <div className="bg-red-600 p-8 rounded-[2rem] text-white shadow-2xl mb-12">
              <h2 className="text-3xl font-black mb-4 flex items-center gap-3"><AlertCircle className="w-8 h-8" /> You are not alone.</h2>
              <p className="text-xl opacity-90 mb-6 font-medium">If you are in immediate danger or feeling suicidal, please reach out to these professional services right away.</p>
              <div className="grid md:grid-cols-2 gap-4">
                <a href="tel:988" className="bg-white text-red-600 p-6 rounded-2xl font-black text-center text-2xl hover:bg-red-50 transition-colors">Call 988</a>
                <a href="sms:988" className="bg-white/20 text-white p-6 rounded-2xl font-black text-center text-2xl hover:bg-white/30 transition-colors">Text 988</a>
              </div>
            </div>
            <h3 className="text-2xl font-black text-white">Global Resources</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-6 border border-white/10 rounded-2xl">
                <span>International Association for Suicide Prevention</span>
                <a href="https://www.iasp.info/resources/Crisis_Centres/" className="text-cyan-400 font-bold flex items-center gap-1">Find Center <ExternalLink className="w-4 h-4" /></a>
              </div>
              <div className="flex justify-between items-center p-6 border border-white/10 rounded-2xl">
                <span>Crisis Text Line (US/Canada/UK)</span>
                <span className="font-bold">Text HOME to 741741</span>
              </div>
            </div>
          </SubPageWrapper>
        );

      case 'mission':
        return (
          <SubPageWrapper title="Our Mission" onBack={() => navigate('landing')} onStartTrial={openTrial}>
            <p>We believe that anxiety shouldn't be a life sentence of uncertainty. Our mission is to democratize mental health technology by bringing clinical-grade predictive tools into the pockets of everyone who needs them.</p>
            <p>By shifting the paradigm from <strong>reactive relief</strong> to <strong>proactive management</strong>, we aim to reduce the global burden of panic disorders by 50% by 2030.</p>
            <div className="p-8 border-l-4 border-cyan-500 bg-cyan-500/5 italic">
              "Technology should serve our biological needs for safety and calm, not just capture our attention." — The AnxiShield Founders
            </div>
          </SubPageWrapper>
        );

      case 'blog':
        return (
          <SubPageWrapper title="Blog" onBack={() => navigate('landing')} onStartTrial={openTrial}>
            <div className="grid gap-12">
              <div className="group cursor-pointer">
                <img src="https://images.unsplash.com/photo-1493612276216-ee3925520721?auto=format&fit=crop&q=80&w=800" className="w-full h-64 object-cover rounded-[2rem] mb-6 group-hover:scale-105 transition-transform duration-500" />
                <Badge color="cyan">Science</Badge>
                <h3 className="text-3xl font-black text-white mt-4 mb-4 group-hover:text-cyan-400 transition-colors">Understanding HRV: The Hidden Pulse of Anxiety</h3>
                <p className="text-slate-400">Learn how subtle changes in your heart rate timing can predict stress before it hits your mind...</p>
              </div>
              <div className="group cursor-pointer">
                <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800" className="w-full h-64 object-cover rounded-[2rem] mb-6 group-hover:scale-105 transition-transform duration-500" />
                <Badge color="purple">Lifestyle</Badge>
                <h3 className="text-3xl font-black text-white mt-4 mb-4 group-hover:text-cyan-400 transition-colors">5 Grounding Rituals for Busy Professionals</h3>
                <p className="text-slate-400">Techniques you can use at your desk, in meetings, or on your commute to stay centered...</p>
              </div>
            </div>
          </SubPageWrapper>
        );

      case 'security':
        return (
          <SubPageWrapper title="Security" onBack={() => navigate('landing')} onStartTrial={openTrial}>
            <p>AnxiShield employs military-grade security protocols to ensure your sensitive mental health information remains protected.</p>
            <div className="space-y-6">
              <div className="p-8 glass rounded-3xl">
                <h4 className="text-xl font-black text-white mb-2">AES-256 Encryption</h4>
                <p className="text-sm">All local and cloud-stored data is encrypted with Advanced Encryption Standard (AES) 256-bit keys.</p>
              </div>
              <div className="p-8 glass rounded-3xl">
                <h4 className="text-xl font-black text-white mb-2">HIPAA & SOC 2 Compliant</h4>
                <p className="text-sm">Our infrastructure meets the highest standards for healthcare and data organizational security.</p>
              </div>
              <div className="p-8 glass rounded-3xl">
                <h4 className="text-xl font-black text-white mb-2">Regular Audits</h4>
                <p className="text-sm">We undergo quarterly penetration testing by third-party security firms to ensure no vulnerabilities exist.</p>
              </div>
            </div>
          </SubPageWrapper>
        );

      case 'contact':
        return (
          <SubPageWrapper title="Contact Us" onBack={() => navigate('landing')} onStartTrial={openTrial}>
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <p>Have questions about your subscription, the 14-day trial, or how our science works? We're here to help.</p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-white font-bold">
                    <Mail className="text-cyan-400" /> support@anxishield.app
                  </div>
                  <div className="flex items-center gap-4 text-white font-bold">
                    <MapPin className="text-cyan-400" /> San Francisco, CA
                  </div>
                </div>
              </div>
              <div className="glass p-8 rounded-[2rem] border-white/10 space-y-4">
                <input type="text" placeholder="Your Name" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-cyan-400" />
                <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-cyan-400" />
                <textarea placeholder="How can we help?" rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-cyan-400"></textarea>
                <Button className="w-full">Send Message</Button>
              </div>
            </div>
          </SubPageWrapper>
        );

      case 'privacy':
      case 'terms':
        return (
          <SubPageWrapper title={view === 'privacy' ? 'Privacy Policy' : 'Terms of Service'} onBack={() => navigate('landing')} onStartTrial={openTrial}>
            <p><strong>Last Updated: January 2025</strong></p>
            <p>This document outlines our legal obligations and your rights as a user of AnxiShield.</p>
            <div className="space-y-6 text-sm">
              <p>1. <strong>Data Stewardship:</strong> We do not sell data. We minimize data collection to only what is necessary for the 14-day forecast algorithm.</p>
              <p>2. <strong>Medical Disclaimer:</strong> AnxiShield is a wellness tool and does not provide medical advice. Always consult with a physician for health-related concerns.</p>
              <p>3. <strong>Subscription Policy:</strong> The 14-day trial is free. After the trial, your account defaults to 'Free Forever' unless you choose to upgrade.</p>
            </div>
          </SubPageWrapper>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-cyan-500/30 selection:text-cyan-100 overflow-x-hidden font-['Inter']">
      
      {/* Crisis Banner */}
      <AnimatePresence>
        {showCrisisBanner && (
          <motion.div 
            initial={{ height: 0 }} 
            animate={{ height: 'auto' }} 
            exit={{ height: 0 }}
            className="bg-red-600/90 backdrop-blur-md border-b border-red-500/50 sticky top-0 z-[100] overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-6 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <AlertCircle className="text-white w-4 h-4 animate-pulse" />
                <p className="text-white text-xs sm:text-sm font-bold">In Crisis? Help is Available 24/7. Call <a href="tel:988" className="underline">988</a> for support.</p>
              </div>
              <div className="flex items-center gap-4">
                <button onClick={() => navigate('crisis')} className="bg-white text-red-600 hover:bg-red-50 px-4 py-1 rounded-full text-xs font-black transition-colors shadow-lg flex items-center gap-2">
                  <PhoneCall className="w-3 h-3" />
                  Immediate Help
                </button>
                <button onClick={() => setShowCrisisBanner(false)} className="text-white opacity-60 hover:opacity-100">
                  <CloseIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 w-full backdrop-blur-lg bg-slate-950/80 border-b border-white/5 h-20 flex items-center mt-0">
        <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => navigate('landing')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-slate-900 shadow-lg group-hover:rotate-6 transition-transform">
              <Shield className="fill-current w-6 h-6" />
            </div>
            <h1 className="text-xl font-black tracking-tighter text-white">AnxiShield</h1>
          </div>
          
          <nav className="hidden lg:flex items-center gap-6">
            <button onClick={() => navigate('landing')} className={`text-sm font-semibold transition-colors ${view === 'landing' ? 'text-cyan-400' : 'text-slate-400 hover:text-cyan-400'}`}>Home</button>
            <button onClick={() => navigate('forecast')} className={`text-sm font-semibold transition-colors ${view === 'forecast' ? 'text-cyan-400' : 'text-slate-400 hover:text-cyan-400'}`}>Forecast</button>
            <button onClick={() => navigate('rescue')} className={`text-sm font-semibold transition-colors ${view === 'rescue' ? 'text-cyan-400' : 'text-slate-400 hover:text-cyan-400'}`}>Rescue</button>
            <button onClick={() => navigate('pricing')} className={`text-sm font-semibold transition-colors ${view === 'pricing' ? 'text-cyan-400' : 'text-slate-400 hover:text-cyan-400'}`}>Pricing</button>
            <button onClick={() => navigate('science')} className={`text-sm font-semibold transition-colors ${view === 'science' ? 'text-cyan-400' : 'text-slate-400 hover:text-cyan-400'}`}>Science</button>
          </nav>

          <div className="flex items-center gap-4">
            <Button onClick={openTrial} className="text-sm px-5 py-2.5">Start 14-Day Trial</Button>
          </div>
        </div>
      </header>

      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <DownloadModal 
        isOpen={isDownloadModalOpen} 
        onClose={() => setIsDownloadModalOpen(false)} 
      />

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-white/5 pt-24 pb-12 relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-blue-500/5 blur-[150px] rounded-full pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-16 mb-24">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-[1.2rem] bg-cyan-500/20 flex items-center justify-center text-cyan-400 border border-cyan-500/30">
                  <Shield className="fill-current w-7 h-7" />
                </div>
                <h1 className="text-2xl font-black text-white tracking-tighter">AnxiShield</h1>
              </div>
              <p className="text-slate-500 max-w-sm mb-10 leading-relaxed font-medium">
                Predictive anxiety protection. Built by psychologists, powered by clinical data.
              </p>
              <div className="flex gap-6">
                <a href="https://x.com/anxishield" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:bg-cyan-400/10 hover:border hover:border-cyan-400/30 transition-all">
                  <Twitter className="w-6 h-6" />
                </a>
                <a href="https://instagram.com/anxishield" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:bg-cyan-400/10 hover:border hover:border-cyan-400/30 transition-all">
                  <Instagram className="w-6 h-6" />
                </a>
              </div>
            </div>
            
            {[
              { title: 'Product', links: [
                { name: '14-Day Forecast', view: 'forecast' },
                { name: 'Rescue Mode', view: 'rescue' },
                { name: 'Pricing', view: 'pricing' }
              ]},
              { title: 'Learn', links: [
                { name: 'Our Science', view: 'science' },
                { name: 'Privacy Model', view: 'privacy-model' },
                { name: 'User Stories', view: 'user-stories' },
                { name: 'Crisis Support', view: 'crisis' }
              ]},
              { title: 'Company', links: [
                { name: 'Mission', view: 'mission' },
                { name: 'Blog', view: 'blog' },
                { name: 'Security', view: 'security' },
                { name: 'Contact', view: 'contact' }
              ]}
            ].map((col, i) => (
              <div key={i}>
                <h4 className="text-white font-black mb-8 uppercase tracking-[0.15em] text-xs">{col.title}</h4>
                <ul className="space-y-5">
                  {col.links.map(link => (
                    <li key={link.name}>
                      <button 
                        onClick={() => navigate(link.view as PageView)}
                        className="text-slate-500 hover:text-cyan-400 transition-colors text-sm font-bold text-left"
                      >
                        {link.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-slate-600 text-xs font-black tracking-widest uppercase">© 2025 AnxiShield. All rights reserved.</p>
            <div className="flex gap-10 text-slate-600 text-xs font-black tracking-widest uppercase">
              <button onClick={() => navigate('privacy')} className="hover:text-white transition-colors">Privacy</button>
              <button onClick={() => navigate('terms')} className="hover:text-white transition-colors">Terms</button>
              <button onClick={() => navigate('security')} className="hover:text-white transition-colors">Security</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
