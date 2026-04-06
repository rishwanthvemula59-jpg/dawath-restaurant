import { useEffect, useRef } from 'react';

export default function ScrollProgress() {
  const barRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      if (barRef.current) {
        barRef.current.style.width = `${progress}%`;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent">
      <div
        ref={barRef}
        className="h-full bg-gradient-to-r from-brand-gold-400 via-brand-gold-200 to-brand-gold-400 
                   transition-[width] duration-150 ease-out shadow-[0_0_10px_rgba(212,168,83,0.5)]"
        style={{ width: '0%' }}
      />
    </div>
  );
}
