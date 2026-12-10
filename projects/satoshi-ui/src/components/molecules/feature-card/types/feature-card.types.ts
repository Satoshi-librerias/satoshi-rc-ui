import type { ReactNode } from "react";

/**
 * @description Define las variantes de presentacion de la tarjeta.
 * @author Steveen Cues
 * @version 1.0.0
 */
export type FeatureCardVariant = "feature" | "compact";

/**
 * @description Define las propiedades de la tarjeta de caracteristica.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface FeatureCardProps {
  readonly icon: ReactNode;
  readonly title: ReactNode;
  readonly number?: string;
  readonly description?: ReactNode;
  readonly children?: ReactNode;
  readonly variant?: FeatureCardVariant;
  readonly className?: string;
}
