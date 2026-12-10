import { memo } from "react";
import type { FC, JSX } from "react";
import type { FeatureCardProps } from "../types/feature-card.types";

/**
 * @description Tarjeta de caracteristica con icono, numero y contenido
 * opcional para componer etiquetas o acciones.
 * @param props Propiedades de la tarjeta.
 * @param props.icon Icono decorativo de la tarjeta.
 * @param props.title Titulo visible de la tarjeta.
 * @param props.number Numero opcional de la tarjeta.
 * @param props.description Descripcion opcional.
 * @param props.children Contenido adicional bajo la descripcion.
 * @param props.variant Variante visual normal o compacta.
 * @param props.className Clases adicionales para el contenedor.
 * @returns Tarjeta de caracteristica lista para renderizar.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const FeatureCard: FC<FeatureCardProps> = memo(function FeatureCard({
  icon,
  title,
  number,
  description,
  children,
  variant = "feature",
  className = "",
}): JSX.Element {
  const isCompact = variant === "compact";

  return (
    <article
      className={`${isCompact ? "group relative min-w-0 overflow-hidden rounded-2xl border border-[color:color-mix(in_oklab,var(--color-base-content)_12%,transparent)] bg-[color:var(--color-base-100)] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[color:color-mix(in_oklab,var(--color-primary)_45%,transparent)] hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0" : "group relative min-w-0 overflow-hidden rounded-2xl border border-[color:color-mix(in_oklab,var(--color-base-content)_12%,transparent)] bg-[color:var(--color-base-100)] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[color:color-mix(in_oklab,var(--color-primary)_45%,transparent)] hover:shadow-xl focus-within:border-[color:color-mix(in_oklab,var(--color-primary)_45%,transparent)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6"} ${className}`.trim()}
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[color:var(--color-primary)] transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none motion-reduce:group-hover:scale-x-100"
      />
      {!isCompact && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[color:color-mix(in_oklab,var(--color-primary)_14%,transparent)] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none"
        />
      )}
      <div className="flex items-start justify-between gap-3">
        <span
          className={
            isCompact
              ? "flex h-10 w-10 items-center justify-center rounded-xl border border-[color:color-mix(in_oklab,var(--color-primary)_25%,transparent)] bg-[color:color-mix(in_oklab,var(--color-primary)_10%,transparent)] text-[color:var(--color-primary)] transition-all duration-300 group-hover:bg-[color:var(--color-primary)] group-hover:text-[color:var(--color-primary-content)] motion-reduce:transition-none"
              : "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[color:color-mix(in_oklab,var(--color-primary)_25%,transparent)] bg-[color:color-mix(in_oklab,var(--color-primary)_10%,transparent)] text-[color:var(--color-primary)] transition-all duration-300 group-hover:bg-[color:var(--color-primary)] group-hover:text-[color:var(--color-primary-content)] motion-reduce:transition-none"
          }
        >
          {icon}
        </span>
        {number !== undefined && !isCompact && (
          <span className="text-3xl font-bold leading-none tabular-nums text-[color:color-mix(in_oklab,var(--color-base-content)_18%,transparent)] transition-colors duration-300 group-hover:text-[color:color-mix(in_oklab,var(--color-primary)_55%,transparent)] motion-reduce:transition-none">
            {number}
          </span>
        )}
      </div>
      <h3
        className={
          isCompact
            ? "mt-3 break-words text-sm font-semibold text-[color:var(--color-base-content)]"
            : "mt-4 break-words text-lg font-semibold text-[color:var(--color-base-content)]"
        }
      >
        {title}
      </h3>
      {description !== undefined && (
        <p className="mt-1.5 break-words text-sm leading-relaxed text-[color:color-mix(in_oklab,var(--color-base-content)_70%,transparent)]">
          {description}
        </p>
      )}
      {number !== undefined && isCompact && (
        <span className="text-xs font-bold tabular-nums text-[color:color-mix(in_oklab,var(--color-base-content)_30%,transparent)] transition-colors duration-300 group-hover:text-[color:var(--color-primary)] motion-reduce:transition-none">
          {number}
        </span>
      )}
      {children}
    </article>
  );
});

export default FeatureCard;
