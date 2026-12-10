import type { FC, JSX } from "react";
import { LanguageSelector } from "@components/molecules";
import { ThemeSelector } from "@components/molecules";
import type { HeaderTranslations } from "../types/header.types";

/**
 * @description Define la variante visual de los selectores en la barra
 * movil. La variante compacta reduce el ancho para compartir la barra con
 * el logo y el toggle del menu.
 * @author Steveen Cues
 * @version 2.0.0
 */
export type HeaderSelectorsMobileVariant = "compact" | undefined;

/**
 * @description Define las propiedades de la seccion de selectores.
 * @author Steveen Cues
 * @version 2.0.0
 */
export interface HeaderSelectorsProps {
  readonly showThemeSelector: boolean;
  readonly showLanguageSelector: boolean;
  readonly translations?: HeaderTranslations;
  readonly additionalActions: React.ReactNode;
  readonly mobileVariant?: HeaderSelectorsMobileVariant;
}

/**
 * @description Agrupa los selectores de tema e idioma con acciones extra.
 * En la variante compacta los activadores muestran el texto desde sm y
 * solo el icono en movil para caber junto al logo en la barra.
 * @author Steveen Cues
 * @version 2.1.0
 */
export const HeaderSelectors: FC<HeaderSelectorsProps> = ({
  showThemeSelector,
  showLanguageSelector,
  additionalActions,
  mobileVariant,
}): JSX.Element => {
  const isCompact = mobileVariant === "compact";
  if (isCompact) {
    return (
      <div className="flex min-w-0 items-center gap-1">
        {showThemeSelector && (
          <div className="w-11 min-w-0 sm:w-40 md:w-40">
            <ThemeSelector compact={true} showDescriptions={false} />
          </div>
        )}

        {showLanguageSelector && (
          <div className="w-11 min-w-0 sm:w-40 md:w-40">
            <LanguageSelector compact={true} />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {showThemeSelector && (
        <div className="w-40 min-w-0">
          <ThemeSelector />
        </div>
      )}

      {showLanguageSelector && (
        <div className="w-40 min-w-0">
          <LanguageSelector />
        </div>
      )}

      {additionalActions}
    </div>
  );
};

export default HeaderSelectors;
