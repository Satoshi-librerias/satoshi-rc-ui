import { getLanguageName } from "../utils";
import type { LanguageSelectorTriggerProps } from "../types";
import type { FC, JSX } from "react";

/**
 * @description Renderiza el activador del selector de idiomas. En modo
 * compacto muestra el texto desde sm y solo el icono en movil.
 * @author Steveen Cues
 * @version 1.3.0
 */
export const LanguageSelectorTrigger: FC<LanguageSelectorTriggerProps> = ({
  language,
  isOpen,
  onClick,
  ariaLabel,
  compact = false,
}): JSX.Element => {
  return (
    <button
      aria-expanded={isOpen}
      aria-haspopup="listbox"
      aria-label={ariaLabel}
      className="btn btn-ghost flex h-11 w-full items-center justify-between gap-2 rounded-full border border-base-content/20 bg-base-100/80 px-3 text-base shadow-sm transition-colors hover:border-primary hover:bg-base-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      onClick={onClick}
      type="button"
    >
      <span className="flex min-w-0 items-center gap-2">
        <svg
          aria-hidden="true"
          className="h-5 w-5 shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
        >
          <circle cx="12" cy="12" r="10" />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"
          />
        </svg>

        {!compact && (
          <span className="truncate">{getLanguageName(language)}</span>
        )}
        {compact && (
          <span className="hidden truncate sm:inline">
            {getLanguageName(language)}
          </span>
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

export default LanguageSelectorTrigger;
