/**
 * Redes sociales del Consejo, en el orden del diseño (Figma · "Redes sociales"): Instagram,
 * Facebook, X, YouTube y LinkedIn. Se usan en la barra superior, en el menú mobile y en el
 * pie de página.
 *
 * Los íconos son blancos de 16 px; donde van en otro color se usan como máscara CSS.
 * Una red sin `href` no se muestra hasta que se cargue la URL de la cuenta.
 */
export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'Instagram', href: 'https://www.instagram.com/cpcesfe1', icon: '/images/header/red-instagram.svg' },
  { label: 'Facebook', href: 'https://www.facebook.com/cpcesfe1', icon: '/images/header/red-facebook.svg' },
  // TODO: completar con la URL de la cuenta de X del Consejo para que aparezca el ícono.
  { label: 'X', href: '', icon: '/images/header/red-x.svg' },
  { label: 'YouTube', href: 'https://www.youtube.com/@cpcesfe1', icon: '/images/header/red-youtube.svg' },
  // TODO: el diseño mobile también muestra LinkedIn; falta la URL de la cuenta y el ícono.
];

/** Solo las redes que ya tienen URL. */
export const ACTIVE_SOCIAL_LINKS = SOCIAL_LINKS.filter((social) => social.href);
