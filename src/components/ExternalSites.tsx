'use client';

import React from 'react';
import { useModal } from '../context/ModalContext';
import { INSTITUTIONS, Institution } from './header/InstitutionLinks';

/**
 * "Acceso a sitios externos" (Figma "CPCE1_Web_Fase3" · Home mobile): en celulares los accesos
 * a DSS y Caja salen del encabezado y quedan debajo del héroe, en dos tarjetas de 56 px con el
 * logo centrado y el ícono de enlace externo arriba a la derecha. En pantallas más anchas la
 * sección no se muestra (los accesos siguen en el encabezado).
 */

// Ancho con que se dibuja cada logo (alto 26 / 30 px en external-sites.css), para que el
// navegador elija la versión remuestreada más cercana
const LOGO_SIZES: Record<Institution['id'], string> = {
  dss: '66px',
  caja: '102px',
};

export default function ExternalSites() {
  const { showToast } = useModal();

  return (
    <section className="external-sites" aria-labelledby="external-sites-title">
      <h2 id="external-sites-title" className="external-sites-title">
        Acceso a sitios externos
      </h2>

      <ul className="external-sites-list">
        {INSTITUTIONS.map((institution) => {
          const content = (
            <>
              <img
                src={institution.logo.src}
                srcSet={institution.logo.srcSet}
                sizes={LOGO_SIZES[institution.id]}
                alt=""
                width={institution.logo.width}
                height={institution.logo.height}
                loading="lazy"
                decoding="async"
                className={`external-site-logo external-site-logo--${institution.id}`}
              />
              <img
                src="/images/header/icono-enlace-externo.svg"
                alt=""
                width={12}
                height={12}
                className="external-site-arrow"
              />
            </>
          );

          return (
            <li key={institution.id}>
              {institution.href ? (
                <a
                  href={institution.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="external-site"
                  aria-label={`${institution.description} (abre en una pestaña nueva)`}
                >
                  {content}
                </a>
              ) : (
                <button
                  type="button"
                  className="external-site"
                  onClick={() => showToast(institution.toastLabel)}
                  aria-label={`${institution.name}: ${institution.description}`}
                >
                  {content}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
