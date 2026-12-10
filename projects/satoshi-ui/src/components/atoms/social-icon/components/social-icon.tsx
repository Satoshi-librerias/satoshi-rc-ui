import type { CSSProperties, FC, JSX } from "react";
import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
  FaXTwitter,
  FaFacebook,
  FaYoutube,
  FaTiktok,
} from "react-icons/fa6";
import type { SocialIconProps } from "../types/social-icon.types";

/**
 * @description Mapa de iconos de redes sociales disponibles.
 * @author Steveen Cues
 * @version 1.0.0
 */
const SOCIAL_ICONS: Record<
  string,
  FC<{ className?: string; style?: CSSProperties }>
> = {
  linkedin: FaLinkedin,
  github: FaGithub,
  instagram: FaInstagram,
  whatsapp: FaWhatsapp,
  x: FaXTwitter,
  twitter: FaXTwitter,
  facebook: FaFacebook,
  youtube: FaYoutube,
  tiktok: FaTiktok,
};

/**
 * @description Icono de red social unificado del kit. Resuelve el icono por
 * nombre y hereda el color del texto del contenedor.
 * @example
 * <SocialIcon name="linkedin" size={18} />
 * @author Steveen Cues
 * @version 1.0.1
 */
export const SocialIcon: FC<SocialIconProps> = ({
  name,
  size = 18,
  className = "",
}): JSX.Element => {
  const IconComponent = SOCIAL_ICONS[name.toLowerCase()];

  if (IconComponent === undefined) {
    return <span aria-hidden="true" className="hidden" />;
  }

  return (
    <IconComponent
      aria-hidden="true"
      className={className}
      style={{ fontSize: size }}
    />
  );
};

export default SocialIcon;
