import { motion } from 'motion/react';
import { LucideIcon, ArrowRight, Star, Coins, Microscope, Quote as QuoteIcon } from 'lucide-react';
import { SlideData } from '../data/slides';

interface Props {
  slide: SlideData;
}

export default function SlideRenderer({ slide }: Props) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        duration: 0.6, 
        staggerChildren: 0.15 
      } 
    },
    exit: { 
      opacity: 0,
      transition: { duration: 0.4 } 
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const renderCover = () => (
    <div className="flex flex-col items-center justify-center text-center h-full relative overflow-hidden">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.2 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute w-[600px] h-[600px] rounded-full border border-apple-blue/30 -z-10"
      />
      {slide.chapter && (
        <motion.div variants={itemVariants} className="mb-8 px-4 py-1 rounded-full border border-white/20 text-sm font-medium tracking-widest uppercase">
          {slide.chapter}
        </motion.div>
      )}
      <motion.h1 
        variants={itemVariants} 
        style={slide.id === 1 ? { fontWeight: 'normal' } : {}}
        className="text-6xl md:text-8xl font-display font-medium tracking-tight mb-8 whitespace-pre-line leading-tight"
      >
        {slide.title}
      </motion.h1>
      {slide.subtitle && (
        <motion.p 
          variants={itemVariants} 
          style={slide.id === 1 ? { fontSize: '43px', color: '#ffffff', fontWeight: 'bold' } : {}}
          className={slide.id === 1 ? "mb-12 max-w-4xl" : "text-xl md:text-2xl text-apple-text/60 mb-12 max-w-2xl font-light"}
        >
          {slide.subtitle}
        </motion.p>
      )}
      <div className="h-px w-24 bg-gradient-to-r from-transparent via-white/40 to-transparent mb-12" />
      {slide.content && (
        <motion.div 
          variants={itemVariants} 
          style={slide.id === 1 ? { color: '#f5f8f8', fontWeight: 500 } : {}}
          className={slide.id === 1 ? "text-lg max-w-xl tracking-widest" : "text-lg text-apple-text/40 max-w-xl"}
        >
          {typeof slide.content === 'string' ? slide.content : slide.content.join(' · ')}
        </motion.div>
      )}
    </div>
  );

  const renderStat = () => (
    <div className="flex flex-col h-full">
      {slide.chapter && (
        <motion.div variants={itemVariants} className="mt-20 mb-8 self-center px-4 py-1 rounded-full bg-apple-blue/10 border border-apple-blue/20 text-apple-blue text-sm font-medium">
          {slide.chapter}
        </motion.div>
      )}
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <motion.h2 variants={itemVariants} className="text-4xl font-display font-medium mb-16 opacity-80">
          {slide.title}
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full max-w-5xl">
          {slide.stats?.map((stat, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants}
              className="flex flex-col items-center p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors"
            >
              <div className="text-6xl font-display font-bold text-red-500 mb-4">{stat.value}</div>
              <div className="text-2xl font-medium mb-2">{stat.label}</div>
              {stat.sublabel && <div className="text-apple-text/40">{stat.sublabel}</div>}
            </motion.div>
          ))}
        </div>
        {slide.subtitle && (
          <motion.p variants={itemVariants} className="mt-12 text-2xl font-medium">
            {slide.subtitle}
          </motion.p>
        )}
        {slide.content && (
          <motion.div variants={itemVariants} className="mt-8 text-apple-text/60 max-w-2xl">
            {Array.isArray(slide.content) ? slide.content.map((c, i) => <p key={i}>{c}</p>) : slide.content}
          </motion.div>
        )}
      </div>
    </div>
  );

  const renderComparison = () => (
    <div className="flex flex-col h-full pt-20">
      {slide.chapter && <motion.div variants={itemVariants} className="mb-12 text-sm text-apple-blue tracking-widest">{slide.chapter}</motion.div>}
      <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-display mb-20">{slide.title}</motion.h2>
      
      <div className="flex-1 flex items-center justify-center gap-8 md:gap-16 w-full max-w-6xl mx-auto">
        {slide.comparisons?.map((comp, i) => (
          <div key={i} className="flex flex-col md:flex-row items-center gap-12 w-full">
            <motion.div 
              variants={itemVariants}
              className="flex-1 p-10 rounded-3xl bg-white/5 border-l-4 border-red-500/50 w-full"
            >
              <div className="text-red-400 text-sm font-medium mb-6 uppercase tracking-wider">{comp.left.title}</div>
              <div className="text-3xl font-medium leading-normal">{comp.left.desc}</div>
            </motion.div>
            
            <motion.div variants={itemVariants} className="text-apple-blue">
              <ArrowRight size={48} />
            </motion.div>
            
            <motion.div 
              variants={itemVariants}
              className="flex-1 p-10 rounded-3xl bg-apple-blue/5 border-l-4 border-apple-blue w-full"
            >
              <div className="text-apple-blue text-sm font-medium mb-6 uppercase tracking-wider">{comp.right.title}</div>
              <div className="text-3xl font-medium leading-normal italic text-apple-blue">{comp.right.desc}</div>
            </motion.div>
          </div>
        ))}
      </div>
      {slide.footer && <motion.div variants={itemVariants} className="mt-12 text-center text-apple-text/40">{slide.footer}</motion.div>}
    </div>
  );

  const renderContent = () => (
    <div className="flex flex-col h-full py-20 px-4 md:px-12 max-w-6xl mx-auto">
      <div className="flex flex-col">
        {slide.chapter && <motion.div variants={itemVariants} className="mb-4 text-apple-blue text-sm uppercase tracking-[0.2em] font-medium">{slide.chapter}</motion.div>}
        <motion.h2 variants={itemVariants} className="text-5xl md:text-7xl font-display font-medium mb-12 leading-tight">
          {slide.title}
        </motion.h2>
        {slide.subtitle && (
          <motion.p variants={itemVariants} className="text-2xl text-apple-text/60 mb-12 font-light">
            {slide.subtitle}
          </motion.p>
        )}
      </div>

      <div className="flex-1 flex flex-col md:flex-row gap-12 mt-4">
        <motion.div variants={itemVariants} className="flex-1 space-y-8">
          {Array.isArray(slide.content) ? slide.content.map((item, i) => (
            <div key={i} className="flex items-start gap-4 p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/[0.08] transition-colors">
              <div className="h-2 w-2 rounded-full bg-apple-blue mt-3" />
              <div className="text-xl md:text-2xl leading-relaxed text-apple-text/80">{item}</div>
            </div>
          )) : (
            <div className="text-2xl md:text-3xl leading-relaxed text-apple-text/90 italic">{slide.content}</div>
          )}
        </motion.div>

        {slide.highlight && (
          <motion.div 
            variants={itemVariants}
            className="hidden md:flex w-1/3 flex-col items-center justify-center p-12 rounded-[3rem] bg-gradient-to-br from-apple-blue/20 to-transparent border border-apple-blue/20"
          >
            <div className="text-9xl mb-8 text-apple-blue">
              {slide.highlight === '＄' && <Coins size={120} />}
              {slide.highlight === '★' && <Star size={120} />}
              {slide.highlight === '▲' && <Microscope size={120} />}
            </div>
          </motion.div>
        )}
      </div>
      
      {slide.stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {slide.stats.map((stat, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants}
              className="p-8 rounded-3xl bg-white/5 border border-white/10"
            >
              <div className="text-3xl font-display font-bold text-apple-blue mb-2">{stat.value}</div>
              <div className="text-xl">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );

  const renderQuote = () => (
    <div className="flex flex-col items-center justify-center h-full text-center max-w-4xl mx-auto px-8">
      <motion.div variants={itemVariants} className="text-apple-blue/40 mb-12 rotate-180">
        <QuoteIcon size={80} fill="currentColor" />
      </motion.div>
      <motion.p variants={itemVariants} className="text-4xl md:text-6xl font-display font-light leading-snug mb-16 italic">
        "{slide.content}"
      </motion.p>
      <motion.h3 variants={itemVariants} className="text-3xl font-medium tracking-widest text-apple-text/80 uppercase">
        {slide.footer}
      </motion.h3>
      <motion.div variants={itemVariants} className="mt-20 text-apple-blue/40">
        <QuoteIcon size={80} fill="currentColor" />
      </motion.div>
    </div>
  );

  const switchRenderer = () => {
    switch (slide.type) {
      case 'cover': return renderCover();
      case 'stat': return renderStat();
      case 'comparison': return renderComparison();
      case 'content': return renderContent();
      case 'quote': return renderQuote();
      default: return renderContent();
    }
  };

  return (
    <motion.section
      key={slide.id}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="absolute inset-0 w-full h-full bg-gradient-apple flex flex-col p-8 md:p-12 overflow-hidden"
    >
      {/* Background accents */}
      <div className="blur-circle blur-circle-1" />
      <div className="blur-circle blur-circle-2" />
      
      <div className="flex-1 relative z-10">
        {switchRenderer()}
      </div>
      
      <footer className="h-16 flex items-center justify-between border-t border-white/5 mt-8 pt-4 relative z-10">
        <div className="text-[10px] tracking-widest uppercase opacity-30 font-medium">From Business Logic to Asset Allocation</div>
        <div className="flex-1 max-w-md mx-8 flex gap-1 h-1 items-center">
          {Array.from({ length: 56 }).map((_, i) => (
            <div 
              key={i} 
              className={`flex-1 transition-all duration-500 rounded-full ${i + 1 === parseInt(slide.pageNumber) ? 'bg-apple-blue h-1 shadow-[0_0_8px_rgba(0,113,227,0.5)]' : 'bg-white/10 h-[2px]'}`} 
            />
          ))}
        </div>
        <div className="text-[10px] font-mono opacity-30 tracking-widest">{slide.pageNumber} / 56</div>
      </footer>
    </motion.section>
  );
}
