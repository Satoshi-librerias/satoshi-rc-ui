import type { FC, JSX } from "react";
import { useLanguage, useTheme } from "@libs";
import { ThemeSelectorPanel } from "./theme-selector-panel";
import { ThemeSelectorTrigger } from "./theme-selector-trigger";
import { SEARCH_THRESHOLD } from "../constants";
import {
  filterThemes,
  prioritizeSelectedTheme,
  translateThemeSelectorMessages,
} from "../utils";
import { useThemeSelectorInteraction } from "../hook";
import type { ThemeSelectorProps } from "../types";

/**
 * @description Permite buscar, visualizar y seleccionar temas disponibles.
 * Prioriza el tema seleccionado sin perder los demas temas filtrados. En
 * modo compacto el activador muestra solo el icono.
 * @author Steveen Cues
 * @version 3.7.0
 */
export const ThemeSelector: FC<ThemeSelectorProps> = ({
  label = "theme.title",
  placeholder = "theme.searchPlaceholder",
  className = "",
  showDescriptions = true,
  translations,
  compact = false,
}): JSX.Element => {
  const { theme, themes, setTheme } = useTheme();
  const { t } = useLanguage();

  const {
    isOpen,
    search,
    containerRef,
    placement,
    handleToggle,
    handleClose,
    handleSearchChange,
    handleSelectTheme,
  } = useThemeSelectorInteraction({
    onSelectTheme: setTheme,
  });

  const messages = translateThemeSelectorMessages(
    translations,
    label,
    placeholder,
    t,
  );

  const filteredThemes = filterThemes(themes, search, t);
  const visibleThemes = prioritizeSelectedTheme(filteredThemes, theme);

  return (
    <div ref={containerRef} className={`relative min-w-0 ${className}`}>
      <ThemeSelectorTrigger
        compact={compact}
        theme={theme}
        isOpen={isOpen}
        ariaLabel={messages.select}
        selectedLabel={messages.selected}
        onToggle={handleToggle}
      />

      {isOpen && (
        <ThemeSelectorPanel
          themes={visibleThemes}
          totalThemes={themes.length}
          selectedTheme={theme.name}
          search={search}
          showSearch={themes.length > SEARCH_THRESHOLD}
          label={messages.title}
          showDescriptions={showDescriptions}
          translations={messages}
          placement={placement}
          onSearchChange={handleSearchChange}
          onSelectTheme={handleSelectTheme}
          onClose={handleClose}
        />
      )}
    </div>
  );
};

export default ThemeSelector;
