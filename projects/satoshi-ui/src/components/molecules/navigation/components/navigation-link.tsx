import type { FC, JSX } from "react";
import { sanitizeHref } from "@libs";
import { isExternalLink } from "../utils/is-external-link.util";
import type { NavigationLinkProps } from "../types/navigation.types";

/**
 * @description Define las clases del enlace sin estado activo.
 * @author Steveen Cues
 * @version 1.3.0
 */
const LINK_BASE_CLASSES =
  "group relative rounded-lg px-3 py-2 text-base font-medium transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

/**
 * @description Define las clases del enlace marcado como activo.
 * @author Steveen Cues
 * @version 1.4.0
 */
const LINK_ACTIVE_CLASSES = "bg-primary text-primary-content";

/**
 * @description Define las clases del subrayado animado del enlace.
 * @author Steveen Cues
 * @version 1.3.0
 */
const UNDERLINE_BASE_CLASSES =
  "absolute inset-x-3 bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-primary transition-transform duration-200 ease-out motion-reduce:transition-none";

/**
 * @description Define las clases del subrayado cuando el enlace esta activo.
 * @author Steveen Cues
 * @version 1.2.0
 */
const UNDERLINE_ACTIVE_CLASSES = "scale-x-100";

/**
 * @description Renderiza un enlace individual de navegacion con soporte
 * para enlaces externos, atributos de seguridad, subrayado animado y
 * marcado del enlace activo mediante aria-current.
 * @author Steveen Cues
 * @version 1.2.0
 */
export const NavigationLink: FC<NavigationLinkProps> = ({
  item,
  isActive = false,
}): JSX.Element => {
  const external = isExternalLink(item);

  return (
    <a
      aria-current={isActive ? "page" : undefined}
      className={`${LINK_BASE_CLASSES} ${isActive ? LINK_ACTIVE_CLASSES : ""}`.trim()}
      href={sanitizeHref(item.href)}
      rel={external ? "noopener noreferrer" : undefined}
      target={external ? "_blank" : undefined}
    >
      {item.label}
      <span
        aria-hidden="true"
        className={`${UNDERLINE_BASE_CLASSES} ${isActive ? UNDERLINE_ACTIVE_CLASSES : "group-hover:scale-x-100"}`.trim()}
      />
    </a>
  );
};

export default NavigationLink;
