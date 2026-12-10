import type { FC, JSX } from "react";

import { useLanguage } from "@libs";
import { type ThemeSelectorTriggerProps } from "../types";

/**
 * @description Renderiza el activador del selector de temas. En modo
 * compacto muestra el texto desde sm y solo el icono en movil.
 * @author Steveen Cues
 * @version 1.7.0
 */
export const ThemeSelectorTrigger: FC<ThemeSelectorTriggerProps> = ({
  theme,
  isOpen,
  ariaLabel,
  selectedLabel,
  onToggle,
  compact = false,
}): JSX.Element => {
  const { t } = useLanguage();
  const themeName = t(theme.manifest.name);

  return (
    <button
      type="button"
      aria-label={`${ariaLabel ?? selectedLabel ?? themeName}: ${themeName}`}
      aria-haspopup="listbox"
      aria-expanded={isOpen}
      onClick={onToggle}
      className="btn btn-ghost flex h-11 w-full items-center justify-between gap-2 rounded-full border border-base-content/20 bg-base-100/80 px-3 text-base shadow-sm transition-colors hover:border-primary hover:bg-base-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <span className="flex min-w-0 items-center gap-2">
        <span
          aria-hidden="true"
          data-theme={theme.name}
          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-base-300 bg-base-100"
        >
          <span className="h-3 w-3 rounded-full bg-primary" />
        </span>

        {!compact && <span className="truncate">{themeName}</span>}
        {compact && (
          <span className="hidden truncate sm:inline">{themeName}</span>
        )}
      </span>

      {!compact && (
        <svg
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
        </svg>
      )}

      {compact && (
        <svg
          aria-hidden="true"
          className={`hidden h-4 w-4 shrink-0 transition-transform sm:block ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
        </svg>
      )}
    </button>
  );
};

export default ThemeSelectorTrigger;
