import { memo } from "react";
import type { FC, JSX } from "react";
import { sanitizeHref } from "@libs";
import { SocialIcon } from "@components/atoms";
import type { SocialLinksProps } from "../types/social-links.types";

/**
 * @description Lista enlaces accesibles a perfiles de redes sociales.
 * @param props Propiedades de los enlaces.
 * @param props.links Enlaces con nombre de icono, destino y etiqueta.
 * @param props.variant Variante visual normal o sobre imagen.
 * @param props.className Clases adicionales para el contenedor.
 * @returns Lista de enlaces sociales lista para renderizar.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const SocialLinks: FC<SocialLinksProps> = memo(function SocialLinks({
  links,
  variant = "default",
  className = "",
}): JSX.Element {
  const linkClassName =
    variant === "overlay"
      ? "flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-all duration-300 hover:-translate-y-1 hover:border-[color:var(--color-primary)] hover:bg-[color:var(--color-primary)] hover:text-[color:var(--color-primary-content)] hover:shadow-lg hover:shadow-[color:color-mix(in_oklab,var(--color-primary)_30%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--color-primary)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      : "flex h-9 w-9 items-center justify-center rounded-full border border-[color:color-mix(in_oklab,var(--color-base-content)_15%,transparent)] bg-[color:var(--color-base-100)] text-[color:var(--color-base-content)] transition-all duration-300 hover:-translate-y-1 hover:border-[color:var(--color-primary)] hover:bg-[color:var(--color-primary)] hover:text-[color:var(--color-primary-content)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--color-primary)] motion-reduce:transition-none motion-reduce:hover:translate-y-0";

  return (
    <div className={`flex items-center gap-2 ${className}`.trim()}>
      {links.map((link) => (
        <a
          aria-label={link.label}
          className={linkClassName}
          href={sanitizeHref(link.href)}
          key={link.name}
          rel="noreferrer"
          target="_blank"
        >
          <SocialIcon name={link.name} size={15} />
        </a>
      ))}
    </div>
  );
});

export default SocialLinks;
