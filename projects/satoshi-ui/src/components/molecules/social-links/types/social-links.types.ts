/**
 * @description Define un enlace a un perfil de red social.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface SocialLinkItem {
  readonly name: string;
  readonly href: string;
  readonly label: string;
}

/**
 * @description Define las propiedades de la lista de redes sociales.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface SocialLinksProps {
  readonly links: readonly SocialLinkItem[];
  readonly variant?: "default" | "overlay";
  readonly className?: string;
}
