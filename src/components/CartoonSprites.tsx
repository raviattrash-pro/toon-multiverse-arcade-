import React from 'react';

interface SpriteProps {
  character: string;
  size?: number;
  className?: string;
  emotion?: 'neutral' | 'angry' | 'shocked' | 'happy' | 'smug';
}

export const CartoonAvatar: React.FC<SpriteProps> = ({ character, size = 64, className = '', emotion = 'neutral' }) => {
  return (
    <div
      style={{ width: size, height: size }}
      className={`relative inline-flex items-center justify-center shrink-0 rounded-2xl overflow-hidden border-2 border-slate-900 bg-slate-800 shadow-md ${className}`}
    >
      {character === 'shinchan' && (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {/* Background circle */}
          <rect width="100" height="100" fill="#fee2e2" />
          {/* Shinchan Face */}
          <path d="M 22 45 C 18 68, 38 88, 65 85 C 85 82, 92 60, 85 45 C 80 32, 65 24, 45 25 C 28 26, 24 35, 22 45 Z" fill="#fed7aa" stroke="#000" strokeWidth="3" />
          {/* Hair */}
          <path d="M 28 32 C 35 15, 60 14, 78 26 C 65 20, 45 22, 32 30 Z" fill="#09090b" />
          {/* Thick Iconic Eyebrows */}
          <path d="M 26 38 Q 38 30 50 38" fill="none" stroke="#000" strokeWidth="6" strokeLinecap="round" />
          <path d="M 58 38 Q 70 30 82 38" fill="none" stroke="#000" strokeWidth="6" strokeLinecap="round" />
          {/* Big Cartoon Eyes */}
          <ellipse cx="38" cy="48" rx="6" ry="8" fill="#000" />
          <circle cx="36" cy="46" r="2.5" fill="#fff" />
          <ellipse cx="68" cy="48" rx="6" ry="8" fill="#000" />
          <circle cx="66" cy="46" r="2.5" fill="#fff" />
          {/* Rosy Cheeks */}
          <circle cx="28" cy="58" r="7" fill="#f87171" opacity="0.6" />
          <circle cx="78" cy="58" r="7" fill="#f87171" opacity="0.6" />
          {/* Mouth */}
          {emotion === 'angry' ? (
            <path d="M 44 68 Q 54 60 64 68" stroke="#000" strokeWidth="3" fill="none" />
          ) : emotion === 'shocked' ? (
            <ellipse cx="54" cy="68" rx="7" ry="9" fill="#e11d48" stroke="#000" strokeWidth="2" />
          ) : (
            <path d="M 42 64 Q 54 74 66 64" stroke="#000" strokeWidth="3" fill="#e11d48" />
          )}
        </svg>
      )}

      {character === 'misae' && (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect width="100" height="100" fill="#fdf4ff" />
          {/* Perm Curly Hair */}
          <circle cx="30" cy="35" r="18" fill="#78350f" />
          <circle cx="70" cy="35" r="18" fill="#78350f" />
          <circle cx="50" cy="25" r="20" fill="#78350f" />
          {/* Face */}
          <path d="M 28 42 C 28 72, 72 72, 72 42 Z" fill="#fed7aa" stroke="#000" strokeWidth="3" />
          {/* Angry Eyes */}
          <path d="M 32 45 L 48 50" stroke="#000" strokeWidth="4" />
          <path d="M 68 45 L 52 50" stroke="#000" strokeWidth="4" />
          <circle cx="42" cy="54" r="3" fill="#000" />
          <circle cx="58" cy="54" r="3" fill="#000" />
          {/* Angry Gritting Teeth */}
          <rect x="40" y="65" width="20" height="8" rx="2" fill="#fff" stroke="#000" strokeWidth="2" />
          {/* Wooden Spoon indicator */}
          <path d="M 12 70 L 26 50" stroke="#b45309" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="10" cy="74" rx="6" ry="8" fill="#d97706" />
        </svg>
      )}

      {character === 'shiro' && (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect width="100" height="100" fill="#e0f2fe" />
          {/* Fluffy White Head */}
          <circle cx="50" cy="50" r="32" fill="#ffffff" stroke="#000" strokeWidth="3" />
          {/* Floppy Ears */}
          <path d="M 24 35 Q 12 55 26 65" fill="#f1f5f9" stroke="#000" strokeWidth="3" />
          <path d="M 76 35 Q 88 55 74 65" fill="#f1f5f9" stroke="#000" strokeWidth="3" />
          {/* Eyes */}
          <circle cx="40" cy="46" r="4" fill="#000" />
          <circle cx="60" cy="46" r="4" fill="#000" />
          {/* Button Nose */}
          <ellipse cx="50" cy="55" rx="5" ry="4" fill="#000" />
          {/* Mouth */}
          <path d="M 46 62 Q 50 66 54 62" stroke="#000" strokeWidth="2" fill="none" />
          {/* Blue Collar */}
          <rect x="36" y="78" width="28" height="6" rx="2" fill="#0284c7" stroke="#000" strokeWidth="2" />
        </svg>
      )}

      {character === 'doraemon' && (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect width="100" height="100" fill="#e0f2fe" />
          {/* Round Blue Head */}
          <circle cx="50" cy="48" r="36" fill="#0284c7" stroke="#000" strokeWidth="3" />
          {/* White Face Mask */}
          <ellipse cx="50" cy="54" rx="28" ry="24" fill="#ffffff" stroke="#000" strokeWidth="2.5" />
          {/* Big White Eyes */}
          <ellipse cx="42" cy="30" rx="9" ry="12" fill="#fff" stroke="#000" strokeWidth="2.5" />
          <circle cx="44" cy="32" r="3.5" fill="#000" />
          <circle cx="43" cy="30" r="1.2" fill="#fff" />
          <ellipse cx="58" cy="30" rx="9" ry="12" fill="#fff" stroke="#000" strokeWidth="2.5" />
          <circle cx="56" cy="32" r="3.5" fill="#000" />
          <circle cx="55" cy="30" r="1.2" fill="#fff" />
          {/* Red Nose */}
          <circle cx="50" cy="42" r="6" fill="#ef4444" stroke="#000" strokeWidth="2" />
          <circle cx="48" cy="40" r="2" fill="#fff" />
          {/* Whiskers */}
          <line x1="24" y1="48" x2="38" y2="50" stroke="#000" strokeWidth="2" />
          <line x1="22" y1="55" x2="38" y2="55" stroke="#000" strokeWidth="2" />
          <line x1="24" y1="62" x2="38" y2="60" stroke="#000" strokeWidth="2" />
          <line x1="76" y1="48" x2="62" y2="50" stroke="#000" strokeWidth="2" />
          <line x1="78" y1="55" x2="62" y2="55" stroke="#000" strokeWidth="2" />
          <line x1="76" y1="62" x2="62" y2="60" stroke="#000" strokeWidth="2" />
          {/* Mouth */}
          <line x1="50" y1="48" x2="50" y2="66" stroke="#000" strokeWidth="2" />
          <path d="M 32 64 Q 50 78 68 64" stroke="#000" strokeWidth="2.5" fill="#e11d48" />
          {/* Red Collar & Bell */}
          <rect x="26" y="80" width="48" height="6" rx="2" fill="#ef4444" stroke="#000" strokeWidth="2" />
          <circle cx="50" cy="88" r="6" fill="#eab308" stroke="#000" strokeWidth="2" />
        </svg>
      )}

      {character === 'nobita' && (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect width="100" height="100" fill="#fef9c3" />
          {/* Hair */}
          <circle cx="50" cy="40" r="32" fill="#18181b" />
          {/* Face */}
          <ellipse cx="50" cy="55" rx="25" ry="24" fill="#fed7aa" stroke="#000" strokeWidth="3" />
          {/* Fringe Hair */}
          <path d="M 32 38 Q 50 30 68 38" stroke="#18181b" strokeWidth="6" fill="none" />
          {/* Big Round Glasses */}
          <circle cx="40" cy="52" r="10" fill="#f8fafc" stroke="#000" strokeWidth="3" />
          <circle cx="40" cy="52" r="3" fill="#000" />
          <circle cx="60" cy="52" r="10" fill="#f8fafc" stroke="#000" strokeWidth="3" />
          <circle cx="60" cy="52" r="3" fill="#000" />
          <line x1="50" y1="52" x2="50" y2="52" stroke="#000" strokeWidth="4" />
          {/* Mouth */}
          <path d="M 44 68 Q 50 72 56 68" stroke="#000" strokeWidth="2.5" fill="none" />
        </svg>
      )}

      {character === 'gian' && (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect width="100" height="100" fill="#ffedd5" />
          {/* Crew Cut Hair */}
          <path d="M 24 35 Q 50 18 76 35 Z" fill="#18181b" />
          {/* Big Jaw Face */}
          <path d="M 26 36 L 74 36 L 70 76 Q 50 86 30 76 Z" fill="#fbb6ce" stroke="#000" strokeWidth="3" />
          {/* Angry Eyes */}
          <path d="M 32 44 L 46 48" stroke="#000" strokeWidth="4" />
          <path d="M 68 44 L 54 48" stroke="#000" strokeWidth="4" />
          <circle cx="40" cy="52" r="3" fill="#000" />
          <circle cx="60" cy="52" r="3" fill="#000" />
          {/* Wide Singing Mouth */}
          <ellipse cx="50" cy="68" rx="14" ry="10" fill="#be123c" stroke="#000" strokeWidth="2" />
        </svg>
      )}

      {character === 'ryotsu' && (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect width="100" height="100" fill="#dcfce7" />
          {/* Face */}
          <rect x="25" y="30" width="50" height="48" rx="14" fill="#fdba74" stroke="#000" strokeWidth="3" />
          {/* Spiky Black Hair */}
          <path d="M 22 34 L 28 20 L 40 24 L 50 18 L 62 24 L 74 20 L 78 34 Z" fill="#0f172a" stroke="#000" strokeWidth="2" />
          {/* THE FAMOUS CONNECTED UNIBROW (M-Shape) */}
          <path d="M 26 44 Q 38 32 50 44 Q 62 32 74 44" fill="none" stroke="#000" strokeWidth="7" strokeLinecap="round" />
          {/* Round Eyes */}
          <circle cx="38" cy="52" r="5" fill="#fff" stroke="#000" strokeWidth="2" />
          <circle cx="38" cy="52" r="2.5" fill="#000" />
          <circle cx="62" cy="52" r="5" fill="#fff" stroke="#000" strokeWidth="2" />
          <circle cx="62" cy="52" r="2.5" fill="#000" />
          {/* Big Broad Grin */}
          <path d="M 32 64 Q 50 82 68 64 Z" fill="#fff" stroke="#000" strokeWidth="2.5" />
          <line x1="40" y1="66" x2="40" y2="72" stroke="#000" strokeWidth="1.5" />
          <line x1="50" y1="66" x2="50" y2="74" stroke="#000" strokeWidth="1.5" />
          <line x1="60" y1="66" x2="60" y2="72" stroke="#000" strokeWidth="1.5" />
          {/* Police Collar */}
          <path d="M 25 78 L 50 88 L 75 78" stroke="#15803d" strokeWidth="6" fill="none" />
        </svg>
      )}

      {character === 'ohara' && (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect width="100" height="100" fill="#fee2e2" />
          {/* Police Cap */}
          <path d="M 20 30 Q 50 18 80 30 L 76 38 L 24 38 Z" fill="#1e3a8a" stroke="#000" strokeWidth="2" />
          <rect x="46" y="24" width="8" height="8" rx="2" fill="#eab308" />
          {/* Face */}
          <path d="M 28 38 L 72 38 L 68 76 Q 50 84 32 76 Z" fill="#fed7aa" stroke="#000" strokeWidth="3" />
          {/* Angry Eyebrows */}
          <line x1="32" y1="44" x2="46" y2="50" stroke="#000" strokeWidth="4" />
          <line x1="68" y1="44" x2="54" y2="50" stroke="#000" strokeWidth="4" />
          {/* Eyes */}
          <circle cx="40" cy="52" r="3" fill="#000" />
          <circle cx="60" cy="52" r="3" fill="#000" />
          {/* Mustache */}
          <path d="M 36 64 Q 50 60 64 64 L 60 68 Q 50 64 40 68 Z" fill="#1e293b" />
          {/* Fuming Mouth */}
          <ellipse cx="50" cy="74" rx="8" ry="4" fill="#991b1b" />
        </svg>
      )}

      {character === 'nakagawa' && (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect width="100" height="100" fill="#fef3c7" />
          {/* Yellow Stylish Hair */}
          <path d="M 26 40 Q 50 15 74 40 Q 64 25 36 25 Z" fill="#f59e0b" stroke="#000" strokeWidth="2" />
          {/* Handsome Face */}
          <path d="M 30 38 L 70 38 L 64 74 Q 50 84 36 74 Z" fill="#fed7aa" stroke="#000" strokeWidth="2.5" />
          {/* Gentle Eyes */}
          <circle cx="42" cy="50" r="3.5" fill="#0284c7" />
          <circle cx="58" cy="50" r="3.5" fill="#0284c7" />
          {/* Polished Smile */}
          <path d="M 44 65 Q 50 70 56 65" stroke="#000" strokeWidth="2" fill="none" />
        </svg>
      )}

      {character === 'korosuke' && (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect width="100" height="100" fill="#fef3c7" />
          {/* Samurai Topknot */}
          <line x1="50" y1="22" x2="50" y2="10" stroke="#b45309" strokeWidth="4" />
          <circle cx="50" cy="10" r="5" fill="#b45309" stroke="#000" strokeWidth="2" />
          {/* Golden/Yellow Sphere Head */}
          <circle cx="50" cy="48" r="34" fill="#fbbf24" stroke="#000" strokeWidth="3" />
          {/* Red Eye-rings */}
          <circle cx="38" cy="42" r="10" fill="#f87171" stroke="#dc2626" strokeWidth="2" />
          <circle cx="38" cy="42" r="4" fill="#000" />
          <circle cx="62" cy="42" r="10" fill="#f87171" stroke="#dc2626" strokeWidth="2" />
          <circle cx="62" cy="42" r="4" fill="#000" />
          {/* Red Cheeks */}
          <circle cx="28" cy="56" r="6" fill="#ef4444" opacity="0.7" />
          <circle cx="72" cy="56" r="6" fill="#ef4444" opacity="0.7" />
          {/* Wide Mouth with Single Tooth */}
          <path d="M 40 60 Q 50 72 60 60 Z" fill="#be123c" stroke="#000" strokeWidth="2" />
          <rect x="47" y="60" width="6" height="4" fill="#fff" />
          {/* Katana Wooden Hilt peeking */}
          <line x1="72" y1="30" x2="88" y2="18" stroke="#78350f" strokeWidth="5" strokeLinecap="round" />
        </svg>
      )}

      {character === 'kazama' && (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect width="100" height="100" fill="#f0fdf4" />
          {/* Styled Blue Hair Swoop */}
          <path d="M 22 45 C 16 18, 54 12, 78 35 C 64 26, 42 28, 28 40 Z" fill="#1e3a8a" stroke="#000" strokeWidth="2.5" />
          {/* Face */}
          <ellipse cx="50" cy="55" rx="26" ry="24" fill="#fed7aa" stroke="#000" strokeWidth="3" />
          {/* Smart Eyebrows */}
          <path d="M 32 42 L 46 44" stroke="#000" strokeWidth="3" strokeLinecap="round" />
          <path d="M 68 42 L 54 44" stroke="#000" strokeWidth="3" strokeLinecap="round" />
          {/* Big anime eyes */}
          <ellipse cx="40" cy="50" rx="5" ry="6.5" fill="#000" />
          <circle cx="38" cy="48" r="2" fill="#fff" />
          <ellipse cx="60" cy="50" rx="5" ry="6.5" fill="#000" />
          <circle cx="58" cy="48" r="2" fill="#fff" />
          {/* Green Collar */}
          <path d="M 32 78 L 50 88 L 68 78" stroke="#16a34a" strokeWidth="6" fill="none" />
          {/* Smile or Blush */}
          <path d="M 44 65 Q 50 70 56 65" stroke="#000" strokeWidth="2" fill="none" />
          <rect x="28" y="56" width="6" height="3" fill="#f87171" opacity="0.6" />
          <rect x="66" y="56" width="6" height="3" fill="#f87171" opacity="0.6" />
        </svg>
      )}

      {character === 'masao' && (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect width="100" height="100" fill="#fef2f2" />
          {/* Round Bald Onigiri Head */}
          <circle cx="50" cy="50" r="32" fill="#fed7aa" stroke="#000" strokeWidth="3" />
          {/* Nervous Round Eyes with Tears */}
          <circle cx="38" cy="48" r="4.5" fill="#000" />
          <circle cx="62" cy="48" r="4.5" fill="#000" />
          {/* Worried Eyebrows */}
          <path d="M 32 42 Q 38 38 44 44" stroke="#000" strokeWidth="2.5" fill="none" />
          <path d="M 68 42 Q 62 38 56 44" stroke="#000" strokeWidth="2.5" fill="none" />
          {/* Tear Drop */}
          <path d="M 68 52 C 68 56, 74 56, 74 52 C 74 48, 68 52, 68 52 Z" fill="#38bdf8" />
          {/* Trembling Mouth */}
          <path d="M 42 66 Q 46 64 50 66 Q 54 64 58 66" stroke="#000" strokeWidth="2.5" fill="none" />
        </svg>
      )}

      {character === 'kiteretsu' && (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect width="100" height="100" fill="#e0e7ff" />
          {/* Backwards Red Cap */}
          <path d="M 25 36 Q 50 18 75 36" fill="#dc2626" stroke="#000" strokeWidth="2" />
          <rect x="68" y="32" width="16" height="5" rx="2" fill="#dc2626" stroke="#000" strokeWidth="2" />
          {/* Face */}
          <circle cx="50" cy="52" r="28" fill="#fed7aa" stroke="#000" strokeWidth="2.5" />
          {/* Glasses */}
          <circle cx="42" cy="50" r="9" fill="#fff" stroke="#000" strokeWidth="2.5" />
          <circle cx="42" cy="50" r="2.5" fill="#000" />
          <circle cx="58" cy="50" r="9" fill="#fff" stroke="#000" strokeWidth="2.5" />
          <circle cx="58" cy="50" r="2.5" fill="#000" />
          {/* Smile */}
          <path d="M 45 66 Q 50 70 55 66" stroke="#000" strokeWidth="2" fill="none" />
        </svg>
      )}

      {character === 'nexus' && (
        <svg viewBox="0 0 100 100" className="w-full h-full animate-pulse">
          <rect width="100" height="100" fill="#0f172a" />
          {/* Glowing Nexus Core */}
          <circle cx="50" cy="50" r="32" fill="#6366f1" stroke="#ec4899" strokeWidth="4" />
          <polygon points="50,22 76,70 24,70" fill="#a855f7" opacity="0.8" />
          <circle cx="50" cy="50" r="12" fill="#38bdf8" />
          {/* Dimensional Spark Rings */}
          <circle cx="50" cy="50" r="38" fill="none" stroke="#22d3ee" strokeWidth="2" strokeDasharray="6 4" />
        </svg>
      )}

      {/* Fallback for other characters */}
      {!['shinchan', 'misae', 'shiro', 'doraemon', 'nobita', 'gian', 'ryotsu', 'ohara', 'nakagawa', 'korosuke', 'kiteretsu', 'nexus'].includes(character) && (
        <div className="w-full h-full flex items-center justify-center font-arcade text-xs text-amber-400 font-bold">
          {character.slice(0, 3).toUpperCase()}
        </div>
      )}
    </div>
  );
};
