import type { ReactNode } from "react";

/**
 * @description Define las variantes visuales del enlace de accion.
 * @author Steveen Cues
 * @version 1.0.0
 */
export type ActionLinkVariant = "primary" | "inline";

/**
 * @description Define las propiedades del enlace de accion.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface ActionLinkProps {
  readonly href: string;
  readonly children: ReactNode;
  readonly variant?: ActionLinkVariant;
  readonly className?: string;
}
