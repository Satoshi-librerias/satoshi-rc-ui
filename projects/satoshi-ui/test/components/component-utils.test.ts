import { describe, expect, it, vi } from "vitest";

import { getAlertClasses } from "@/components/atoms/alert/utils/get-alert-classes.util";
import { getAvatarClasses } from "@/components/atoms/avatar/utils/get-avatar-classes.util";
import { getBadgeClasses } from "@/components/atoms/badge/utils/get-badge-classes.util";
import { getButtonClasses } from "@/components/atoms/button/utils/get-button-classes.util";
import { getCardClasses } from "@/components/atoms/card/utils/get-card-classes.util";
import { getCheckboxClasses } from "@/components/atoms/checkbox/utils/get-checkbox-classes.util";
import { getContainerClasses } from "@/components/atoms/container/utils/get-container-classes.util";
import { getDividerClasses } from "@/components/atoms/divider/utils/get-divider-classes.util";
import { getDropdownItemClasses } from "@/components/atoms/dropdown-item/utils/get-dropdown-item-classes.util";
import {
  getIconClasses,
  getIconHref,
  resolveIconSize,
} from "@/components/atoms/icon/utils/get-icon-href.util";
import { getInputClasses } from "@/components/atoms/input/utils/get-input-classes.util";
import { getKbdClasses } from "@/components/atoms/kbd/utils/get-kbd-classes.util";
import { getProgressClasses } from "@/components/atoms/progress/utils/get-progress-classes.util";
import { getRadioClasses } from "@/components/atoms/radio/utils/get-radio-classes.util";
import { getSkeletonClasses } from "@/components/atoms/skeleton/utils/get-skeleton-classes.util";
import { getSpinnerClasses } from "@/components/atoms/spinner/utils/get-spinner-classes.util";
import { getSwitchClasses } from "@/components/atoms/switch/utils/get-switch-classes.util";
import { getTextareaClasses } from "@/components/atoms/textarea/utils/get-textarea-classes.util";
import { getTooltipClasses } from "@/components/atoms/tooltip/utils/get-tooltip-classes.util";
import { getAccordionItemClasses } from "@/components/molecules/accordion-item/utils/get-accordion-item-classes.util";
import { getAvatarGroupClasses } from "@/components/molecules/avatar-group/utils/get-avatar-group-classes.util";
import { getBreadcrumbClasses } from "@/components/molecules/breadcrumb/utils/get-breadcrumb-classes.util";
import {
  getButtonGroupClasses,
  getButtonGroupItemClasses,
} from "@/components/molecules/button-group/utils/get-button-group-classes.util";
import { getCalloutActionClasses } from "@/components/molecules/callout-action/utils/get-callout-action-classes.util";
import { getEmptyStateClasses } from "@/components/molecules/empty-state/utils/get-empty-state-classes.util";
import { getFormFieldClasses } from "@/components/molecules/form-field/utils/get-form-field-classes.util";
import { getInputGroupWrapperClasses } from "@/components/molecules/input-group/utils/get-input-group-classes.util";
import { getListItemClasses } from "@/components/molecules/list-item/utils/get-list-item-classes.util";
import { isExternalLink } from "@/components/molecules/navigation/utils/is-external-link.util";
import {
  getPaginationClasses,
  getPaginationPageClasses,
} from "@/components/molecules/pagination/utils/get-pagination-classes.util";
import { getPaginationPages } from "@/components/molecules/pagination/utils/get-pagination-pages.util";
import { getSearchBarClasses } from "@/components/molecules/search-bar/utils/get-search-bar-classes.util";
import { getSectionHeadingClasses } from "@/components/molecules/section-heading/utils/get-section-heading-classes.util";
import { getStatClasses } from "@/components/molecules/stat/utils/get-stat-classes.util";
import {
  getStepperClasses,
  getStepperStepClasses,
} from "@/components/molecules/stepper/utils/get-stepper-classes.util";
import {
  getTabClasses,
  getTabsClasses,
} from "@/components/molecules/tabs/utils/get-tabs-classes.util";
import { getToolbarClasses } from "@/components/molecules/toolbar/utils/get-toolbar-classes.util";
import {
  filterLanguages,
  getLanguageName,
} from "@/components/molecules/language-selector/utils/filter-languages.util";
import { translateLanguageSelectorMessages } from "@/components/molecules/language-selector/utils/translate-language-selector-messages.util";
import { translateResponsiveMenuLabels } from "@/components/molecules/responsive-menu/utils/translate-responsive-menu-labels.util";
import { closeThemeSelector } from "@/components/molecules/theme-selector/utils/close-theme-selector.util";
import { filterThemes } from "@/components/molecules/theme-selector/utils/filter-themes.util";
import { prioritizeSelectedTheme } from "@/components/molecules/theme-selector/utils/prioritize-selected-theme.util";
import { resolveThemeSelectorPlacement } from "@/components/molecules/theme-selector/utils/resolve-placement.util";
import { translateThemeSelectorMessages } from "@/components/molecules/theme-selector/utils/translate-theme-selector-messages.util";
import { getHeaderSurfaceClasses } from "@/components/organisms/header/utils/get-header-surface-classes.util";
import { translateHeaderLabels } from "@/components/organisms/header/utils/translate-header-labels.util";
import type { AppTheme } from "@libs";

const THEME = (name: string): AppTheme => ({
  name,
  manifest: {
    id: name,
    name: `${name}.name`,
    description: `${name}.description`,
    version: "1.0.0",
    author: "Satoshi",
    tags: [],
    supportedFeatures: [],
    isDefault: false,
    isExperimental: false,
  },
});

describe("atom class utilities", () => {
  it("resolves every conditional atom class branch", () => {
    expect(getAlertClasses({ variant: "success" })).toContain("alert-success");
    expect(getAvatarClasses({ variant: "primary" })).toBe("avatar");
    expect(
      getBadgeClasses({ variant: "warning", size: "lg", isOutlined: true }),
    ).toContain("badge-outline");
    expect(
      getBadgeClasses({ variant: "neutral", size: "sm", isOutlined: false }),
    ).not.toContain("badge-outline");
    expect(
      getButtonClasses({
        variant: "accent",
        size: "lg",
        isOutlined: true,
        isFullWidth: true,
        isLoading: true,
      }),
    ).toContain("loading");
    expect(
      getButtonClasses({
        variant: "neutral",
        size: "xs",
        isOutlined: false,
        isFullWidth: false,
        isLoading: false,
      }),
    ).not.toContain("loading");
    expect(getCardClasses({ variant: "primary" })).toContain("bg-primary");
    expect(getCheckboxClasses({ variant: "primary", size: "lg" })).toContain(
      "checkbox-lg",
    );
    expect(
      getContainerClasses({
        maxWidth: "lg",
        align: "start",
        direction: "column",
        gap: "lg",
        padding: "sm",
        sectionSpacing: "spacious",
      }),
    ).toContain("py-16");
    expect(
      getContainerClasses({
        maxWidth: "xl",
        align: "between",
        direction: "row",
        gap: "md",
        padding: "md",
      }),
    ).not.toContain("py-16");
    expect(
      getDividerClasses({ orientation: "vertical", variant: "primary" }),
    ).toContain("divider-vertical");
    expect(
      getDividerClasses({ orientation: "horizontal", variant: "neutral" }),
    ).not.toContain("divider-vertical");
    expect(
      getDropdownItemClasses({ isSelected: true, variant: "primary" }),
    ).toContain("bg-primary/10");
    expect(
      getDropdownItemClasses({ isSelected: false, variant: "neutral" }),
    ).not.toContain("bg-primary/10");
    expect(getInputClasses({ variant: "primary", size: "lg" })).toContain(
      "input-primary",
    );
    expect(getKbdClasses({ variant: "accent", size: "sm" })).toContain(
      "kbd-sm",
    );
    expect(getProgressClasses({ variant: "success" })).toContain(
      "progress-success",
    );
    expect(getRadioClasses({ variant: "accent", size: "sm" })).toContain(
      "radio-sm",
    );
    expect(
      getSkeletonClasses({ variant: "circle", className: "h-4" }),
    ).toContain("rounded-full");
    expect(
      getSkeletonClasses({ variant: "rectangle", className: "" }),
    ).not.toContain("rounded-full");
    expect(getSpinnerClasses({ variant: "secondary", size: "lg" })).toContain(
      "text-secondary",
    );
    expect(getSwitchClasses({ variant: "primary", size: "sm" })).toContain(
      "toggle-sm",
    );
    expect(getTextareaClasses({ variant: "primary", size: "lg" })).toContain(
      "textarea-primary",
    );
    expect(getTooltipClasses({ variant: "primary" })).toContain(
      "tooltip-primary",
    );
  });

  it("resolves icon helpers", () => {
    expect(getIconHref("menu")).toBe("/icons.svg#menu");
    expect(getIconClasses("text-primary")).toBe(
      "inline-block shrink-0 fill-current text-primary",
    );
    expect(getIconClasses("")).toBe("inline-block shrink-0 fill-current");
    expect(resolveIconSize(24)).toBe(24);
    expect(resolveIconSize(undefined)).toBe(24);
  });
});

describe("molecule utilities", () => {
  it("resolves conditional molecule classes", () => {
    expect(
      getAccordionItemClasses({ isOpen: true, isDisabled: true }),
    ).toContain("collapse-open");
    expect(
      getAccordionItemClasses({ isOpen: false, isDisabled: false }),
    ).toContain("collapse-close");
    expect(getAvatarGroupClasses({ size: "lg" })).toContain("w-16");
    expect(getBreadcrumbClasses({ className: "mt-2" })).toContain("mt-2");
    expect(getBreadcrumbClasses({ className: "" })).not.toContain("mt-2");
    expect(getButtonGroupClasses({ size: "sm" })).toContain("btn-sm");
    expect(
      getButtonGroupItemClasses({
        isActive: true,
        variant: "primary",
        size: "lg",
      }),
    ).toContain("btn-active");
    expect(
      getButtonGroupItemClasses({
        isActive: false,
        variant: "neutral",
        size: "xs",
      }),
    ).not.toContain("btn-active");
    expect(getCalloutActionClasses({ variant: "warning" })).toContain(
      "alert-warning",
    );
    expect(getEmptyStateClasses({ className: "p-4" })).toContain("p-4");
    expect(getEmptyStateClasses({ className: "" })).not.toContain("p-4");
    expect(getFormFieldClasses({ hasError: true })).toBe("text-error");
    expect(getFormFieldClasses({ hasError: false })).toBe("");
    expect(getInputGroupWrapperClasses()).toBe("join");
    expect(
      getListItemClasses({ isInteractive: true, isDisabled: false }),
    ).toContain("cursor-pointer");
    expect(
      getListItemClasses({ isInteractive: false, isDisabled: true }),
    ).not.toContain("cursor-pointer");
    expect(getPaginationClasses({ variant: "accent", size: "lg" })).toContain(
      "text-accent",
    );
    expect(getPaginationPageClasses({ isActive: true, size: "sm" })).toContain(
      "btn-active",
    );
    expect(
      getPaginationPageClasses({ isActive: false, size: "xs" }),
    ).not.toContain("btn-active");
    expect(getSearchBarClasses({ size: "lg" })).toContain("input-lg");
    expect(
      getSectionHeadingClasses({ align: "center", className: "p-2" }),
    ).toContain("items-center");
    expect(
      getSectionHeadingClasses({ align: "start", className: "" }),
    ).not.toContain("items-center");
    expect(getStatClasses({ variant: "success", className: "p-2" })).toContain(
      "text-success",
    );
    expect(getStepperClasses({ orientation: "vertical" })).toContain(
      "steps-vertical",
    );
    expect(getStepperStepClasses({ state: "complete" })).toContain(
      "step-primary",
    );
    expect(
      getTabsClasses({ variant: "lifted", size: "lg", className: "p-2" }),
    ).toContain("tabs-lifted");
    expect(
      getTabsClasses({ variant: "default", size: "sm", className: "" }),
    ).not.toContain("tabs-lifted");
    expect(getTabClasses({ isActive: true, size: "md" })).toContain(
      "tab-active",
    );
    expect(getTabClasses({ isActive: false, size: "xs" })).not.toContain(
      "tab-active",
    );
    expect(getToolbarClasses({ variant: "filled" })).toContain("bg-base-200");
  });

  it("resolves pagination ranges for every ellipsis branch", () => {
    expect(getPaginationPages(1, 0)).toEqual([]);
    expect(getPaginationPages(1, 3)).toEqual([1, 2, 3]);
    expect(getPaginationPages(1, 20, 1)).toEqual([1, 2, 3, 4, "ellipsis", 20]);
    expect(getPaginationPages(20, 20, 1)).toEqual([
      1,
      "ellipsis",
      16,
      17,
      18,
      19,
      20,
    ]);
    expect(getPaginationPages(10, 20, 1)).toEqual([
      1,
      "ellipsis",
      9,
      10,
      11,
      "ellipsis",
      20,
    ]);
  });

  it("detects external links using explicit and URL-based flags", () => {
    expect(isExternalLink({ href: "/about" })).toBe(false);
    expect(isExternalLink({ href: "/about", isExternal: true })).toBe(true);
    expect(isExternalLink({ href: "https://example.com" })).toBe(true);
    expect(isExternalLink({ href: "http://example.com" })).toBe(true);
  });

  it("handles language names and filtering branches", () => {
    expect(getLanguageName("es")).toBe("español");
    expect(getLanguageName("invalid_code")).toBe("invalid_code");
    vi.spyOn(Intl.DisplayNames.prototype, "of").mockReturnValueOnce(undefined);
    expect(getLanguageName("es")).toBe("es");
    expect(filterLanguages(["es", "en"], "")).toEqual(["es", "en"]);
    expect(filterLanguages(["es", "en"], "ing")).toEqual(["en"]);
    expect(filterLanguages(["es", "en"], "es")).toEqual(["es"]);
  });

  it("resolves custom and default selector messages", () => {
    const translate = (key: string): string => `translated:${key}`;
    expect(translateLanguageSelectorMessages(undefined, translate)).toEqual({
      select: "translated:language.select",
      listLabel: "translated:language.listLabel",
      searchPlaceholder: "translated:language.searchPlaceholder",
      empty: "translated:language.empty",
      selected: "translated:language.selected",
    });
    expect(
      translateLanguageSelectorMessages({ select: "custom" }, translate).select,
    ).toBe("translated:custom");

    expect(translateResponsiveMenuLabels(undefined, translate)).toEqual({
      open: "translated:menu.open",
      close: "translated:menu.close",
    });
    expect(
      translateResponsiveMenuLabels({ open: "custom.open" }, translate).open,
    ).toBe("translated:custom.open");
  });

  it("filters and prioritizes themes in both branches", () => {
    const light = THEME("light");
    const dark = THEME("dark");
    const translate = (key: string): string => key;
    expect(filterThemes([light, dark], "", translate)).toEqual([light, dark]);
    expect(filterThemes([light, dark], "dark", translate)).toEqual([dark]);
    expect(filterThemes([light, dark], "missing", translate)).toEqual([]);
    expect(prioritizeSelectedTheme([dark, light], light)).toEqual([
      light,
      dark,
    ]);
    expect(prioritizeSelectedTheme([dark], light)).toEqual([light, dark]);
  });

  it("resolves all theme selector placement branches", () => {
    const rect = (
      left: number,
      right: number,
      top: number,
      bottom: number,
    ): DOMRect => ({
      left,
      right,
      top,
      bottom,
      x: left,
      y: top,
      width: right - left,
      height: bottom - top,
      toJSON: () => ({}),
    });
    expect(
      resolveThemeSelectorPlacement({
        container: rect(20, 100, 700, 750),
        viewport: { width: 1024, height: 768 },
      }).vertical,
    ).toBe("top");
    expect(
      resolveThemeSelectorPlacement({
        container: rect(900, 980, 20, 60),
        viewport: { width: 1024, height: 768 },
      }).horizontal,
    ).toBe("left");
    expect(
      resolveThemeSelectorPlacement({
        container: rect(20, 100, 20, 60),
        viewport: { width: 1024, height: 768 },
      }).horizontal,
    ).toBe("right");
    expect(
      resolveThemeSelectorPlacement({
        container: rect(20, 400, 20, 60),
        viewport: { width: 1024, height: 768 },
      }).clampedOffset,
    ).toBe(0);
  });

  it("resolves custom and default theme messages and closes state", () => {
    const translate = (key: string): string => `translated:${key}`;
    const messages = translateThemeSelectorMessages(
      undefined,
      "label",
      "placeholder",
      translate,
    );
    expect(messages.title).toBe("translated:label");
    expect(messages.select).toBe("translated:theme.select");
    expect(
      translateThemeSelectorMessages(
        { title: "custom.title" },
        "label",
        "placeholder",
        translate,
      ).title,
    ).toBe("translated:custom.title");

    const setIsOpen = vi.fn();
    const setSearch = vi.fn();
    closeThemeSelector(setIsOpen, setSearch);
    expect(setIsOpen).toHaveBeenCalledWith(false);
    expect(setSearch).toHaveBeenCalledWith("");
  });
});

describe("header utilities", () => {
  it("resolves every header surface combination", () => {
    expect(getHeaderSurfaceClasses("static", "solid")).toContain("bg-base-100");
    expect(getHeaderSurfaceClasses("sticky", "transparent")).toContain(
      "sticky",
    );
    expect(getHeaderSurfaceClasses("fixed", "transparent")).toContain("fixed");
  });

  it("resolves custom and default header labels", () => {
    const translate = (key: string): string => `translated:${key}`;
    expect(translateHeaderLabels(undefined, translate)).toEqual({
      open: "translated:menu.open",
      close: "translated:menu.close",
      navigationLabel: "translated:navigation.ariaLabel",
    });
    expect(
      translateHeaderLabels({ menuOpen: "custom.open" }, translate).open,
    ).toBe("translated:custom.open");
  });
});
