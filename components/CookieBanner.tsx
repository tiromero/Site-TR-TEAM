import React, { useEffect, useState } from 'react';
import { Cookie } from 'lucide-react';
import { setMetaConsent } from '../lib/metaPixel';

const STORAGE_KEY = 'tr_cookie_consent';

export const CookieBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      } else if (saved === 'declined') {
        setMetaConsent(false);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const handleChoice = (accepted: boolean) => {
    try {
      localStorage.setItem(STORAGE_KEY, accepted ? 'accepted' : 'declined');
    } catch {
      // ignora restrições de armazenamento
    }
    setMetaConsent(accepted);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Aviso de cookies"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-[5500] rounded-2xl bg-[#0e0e12]/95 backdrop-blur-xl border border-purple-500/25 p-4 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.8)]"
    >
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-purple-600/15 border border-purple-500/25 flex items-center justify-center text-purple-400 shrink-0 mt-0.5">
          <Cookie className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-bold text-white mb-1">Privacidade e Cookies</p>
          <p className="text-[11px] text-zinc-400 leading-relaxed mb-3">
            Usamos cookies de análise e marketing para melhorar sua experiência e apresentar conteúdos relevantes da TR TEAM.
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleChoice(true)}
              className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-[11px] font-black uppercase tracking-wider transition-colors cursor-pointer"
            >
              Aceitar
            </button>
            <button
              type="button"
              onClick={() => handleChoice(false)}
              className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 text-[11px] font-bold uppercase tracking-wider border border-white/10 transition-colors cursor-pointer"
            >
              Recusar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
