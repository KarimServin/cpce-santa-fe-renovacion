'use client';

import React from 'react';
import { ACTIVE_SOCIAL_LINKS } from '../../content/social';

interface TopBarProps {
  onHowToRegister: () => void;
  onStudent: () => void;
}

/**
 * Barra superior del encabezado (Figma · "Barra superior"): accesos "¿Cómo matricularte?" y
 * "¿Sos estudiante?" a la izquierda, redes sociales centradas y "Software profesional" a la
 * derecha. No es sticky: se desplaza con la página y queda solo la barra principal fija.
 */
export function TopBar({ onHowToRegister, onStudent }: TopBarProps) {
  return (
    <div className="vanguard-topbar">
      <div className="vanguard-topbar-inner">
        <div className="vanguard-topbar-left">
          <button type="button" className="vanguard-topbar-link" onClick={onHowToRegister}>
            ¿Cómo matricularte?
          </button>
          {/* En celulares no va (Figma mobile: solo "¿Cómo matricularte?" y "Software") */}
          <span className="vanguard-topbar-divider" aria-hidden="true" />
          <button type="button" className="vanguard-topbar-link vanguard-topbar-link--student" onClick={onStudent}>
            ¿Sos estudiante?
          </button>
        </div>

        <ul className="vanguard-topbar-social" aria-label="Redes sociales del Consejo">
          {ACTIVE_SOCIAL_LINKS.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="vanguard-topbar-social-link"
                aria-label={social.label}
                title={social.label}
              >
                <img src={social.icon} alt="" width={16} height={16} />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="https://ssp.contadores.org.ar"
          target="_blank"
          rel="noopener noreferrer"
          className="vanguard-topbar-cta"
          aria-label="Software profesional"
        >
          {/* En mobile se muestra la versión corta del diseño ("Software") */}
          <span className="vanguard-topbar-cta-full">Software profesional</span>
          <span className="vanguard-topbar-cta-short" aria-hidden="true">
            Software
          </span>
        </a>
      </div>
    </div>
  );
}
