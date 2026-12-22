import { useState } from 'react';
import { Atom, Dna, FlaskConical } from 'lucide-react';
import type { SubjectId } from '../types/lab';

interface SubjectArtworkProps {
  subject: SubjectId;
  imagePath: string;
  alt: string;
  className?: string;
}

/**
 * Displays crisp scientific studio imagery blended onto white canvas with
 * subtle animated SVG overlays unique to Biology, Chemistry, and Physics.
 */
export function SubjectArtwork({ subject, imagePath, alt, className = '' }: SubjectArtworkProps) {
  const [imgError, setImgError] = useState(false);

  const FallbackIcon = subject === 'biology' ? Dna : subject === 'chemistry' ? FlaskConical : Atom;

  return (
    <div className={`relative overflow-hidden rounded-[22px] bg-white ${className}`}>
      {!imgError ? (
        <img
          src={imagePath}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#EEF6FF] via-white to-[#DCEEFF]">
          <FallbackIcon className="h-16 w-16 text-[#0094FF]/70" strokeWidth={1.5} />
        </div>
      )}

      {/* Subtle animated SVG overlays tailored to each lab */}
      <svg
        viewBox="0 0 320 240"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {subject === 'biology' && (
          <g>
            <circle cx="52" cy="54" r="16" fill="none" stroke="#0094FF" strokeWidth="1.2" opacity="0.28" className="animate-sv-pulse-ring" style={{ transformOrigin: '52px 54px' }} />
            <circle cx="52" cy="54" r="3.5" fill="#0094FF" opacity="0.7" />
            <circle cx="268" cy="182" r="18" fill="none" stroke="#0EA5E9" strokeWidth="1.2" opacity="0.26" className="animate-sv-pulse-ring" style={{ transformOrigin: '268px 182px', animationDelay: '0.9s' }} />
            <circle cx="268" cy="182" r="3" fill="#0EA5E9" opacity="0.65" />
          </g>
        )}

        {subject === 'chemistry' && (
          <g>
            <circle cx="215" cy="152" r="4" fill="#0094FF" opacity="0.55" className="animate-sv-bubble" />
            <circle cx="232" cy="160" r="3" fill="#00B8FF" opacity="0.55" className="animate-sv-bubble" style={{ animationDelay: '0.8s' }} />
            <circle cx="88" cy="165" r="3.5" fill="#0094FF" opacity="0.5" className="animate-sv-bubble-fast" style={{ animationDelay: '0.35s' }} />
            <circle cx="156" cy="138" r="2.8" fill="#38BDF8" opacity="0.55" className="animate-sv-bubble" style={{ animationDelay: '1.3s' }} />
          </g>
        )}

        {subject === 'physics' && (
          <g>
            <g className="animate-sv-spin-slow" style={{ transformOrigin: '215px 90px' }}>
              <ellipse cx="215" cy="90" rx="54" ry="20" fill="none" stroke="#0094FF" strokeWidth="1" strokeDasharray="5 5" opacity="0.34" />
              <circle cx="269" cy="90" r="3" fill="#0094FF" opacity="0.8" />
            </g>
            <circle cx="72" cy="60" r="3" fill="#00B8FF" opacity="0.65" className="animate-sv-float" />
          </g>
        )}
      </svg>
    </div>
  );
}
