import { memo } from "react";
import type { FC, JSX } from "react";
import { sanitizeHref } from "@libs";
import type { ActionLinkProps } from "../types/action-link.types";

/**
 * @description Enlace de accion con estilo primario y flecha animada.
 * @param props Propiedades del enlace.
 * @param props.href Destino del enlace.
 * @param props.children Texto visible de la accion.
 * @param props.className Clases adicionales para el enlace.
 * @returns Enlace de accion listo para renderizar.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const ActionLink: FC<ActionLinkProps> = memo(function ActionLink({
  href,
  children,
  variant = "primary",
  className = "",
}): JSX.Element {
  const variantClassName =
    variant === "inline"
      ? "group inline-flex items-center gap-1.5 font-semibold text-[color:var(--color-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--color-primary)]"
      : "group inline-flex items-center gap-2 rounded-full bg-[color:var(--color-primary)] px-7 py-3 text-sm font-semibold text-[color:var(--color-primary-content)] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[color:color-mix(in_oklab,var(--color-primary)_35%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--color-primary)] motion-reduce:transition-none motion-reduce:hover:translate-y-0";

  return (
    <a
      className={`${variantClassName} ${className}`.trim()}
      href={sanitizeHref(href)}
    >
      {children}
      <span
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
      >
        →
      </span>
    </a>
  );
});

export default ActionLink;
