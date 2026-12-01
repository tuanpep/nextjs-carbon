import {
  createTheme,
  defaultVariantColorsResolver,
  rem,
  type CSSVariablesResolver,
  type VariantColorsResolver,
} from "@mantine/core";

import { carbonComponents } from "./carbon-components";
import {
  CARBON_ACTIVE_SHADE,
  CARBON_SHADE,
  carbonHover,
  carbonLightColors,
  type CarbonColor,
} from "./carbon-palette";

const fontFamily =
  'var(--font-ibm-plex-sans), "IBM Plex Sans", "Helvetica Neue", Arial, sans-serif';
const fontFamilyMonospace =
  'var(--font-ibm-plex-mono), "IBM Plex Mono", Menlo, "DejaVu Sans Mono", Courier, monospace';

const variantColorResolver: VariantColorsResolver = (input) => {
  if (input.variant === "dashed") {
    return {
      background: "transparent",
      hover: "var(--carbon-hover)",
      color: "var(--carbon-text-1)",
      border: "1px dashed var(--carbon-border-strong)",
    };
  }

  if (input.variant === "outline") {
    return {
      ...defaultVariantColorsResolver(input),
      hover: "transparent",
    };
  }

  const resolved = defaultVariantColorsResolver(input);
  const color = input.color ?? input.theme.primaryColor;

  if (input.variant === "filled" && Object.hasOwn(carbonLightColors, color)) {
    return {
      ...resolved,
      color: input.autoContrast === false ? resolved.color : "#fff",
    };
  }

  return resolved;
};

const spacingScale = [0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 160];

const staticVariables = {
  ...Object.fromEntries(
    spacingScale.map((value, index) => [
      index === 0 ? "--carbon-spacing-none" : `--carbon-spacing-${index}`,
      `${value}px`,
    ]),
  ),
  "--carbon-radius-none": "0",
  "--carbon-font-size-caption": "12px",
  "--carbon-font-size-body": "14px",
  "--carbon-font-size-body-lg": "16px",
  "--carbon-font-size-heading-01": "14px",
  "--carbon-font-size-heading-02": "16px",
  "--carbon-font-size-heading-03": "20px",
  "--carbon-font-size-heading-04": "28px",
  "--carbon-font-size-heading-05": "32px",
  "--carbon-font-weight-regular": "400",
  "--carbon-font-weight-semibold": "600",
  "--carbon-line-height-body": "1.2857",
  "--carbon-ease-productive": "cubic-bezier(0.2, 0, 0.38, 0.9)",
  "--carbon-duration-fast": "70ms",
  "--carbon-duration-moderate": "150ms",
  "--carbon-duration-slow": "240ms",
  "--carbon-shadow": "0 2px 6px rgb(0 0 0 / 30%)",
};

export const carbonTheme = createTheme({
  colors: {
    ...carbonLightColors,
    dark: [
      "#f4f4f4",
      "#e0e0e0",
      "#c6c6c6",
      "#a8a8a8",
      "#8d8d8d",
      "#6f6f6f",
      "#525252",
      "#393939",
      "#262626",
      "#161616",
    ],
  },
  primaryColor: "blue",
  primaryShade: CARBON_SHADE,
  variantColorResolver,
  black: "#161616",
  white: "#ffffff",
  cursorType: "pointer",
  fontFamily,
  fontFamilyMonospace,
  fontSizes: {
    xs: rem(12),
    sm: rem(12),
    md: rem(14),
    lg: rem(16),
    xl: rem(20),
  },
  lineHeights: {
    xs: "1.333",
    sm: "1.333",
    md: "1.2857",
    lg: "1.375",
    xl: "1.4",
  },
  headings: {
    fontFamily,
    fontWeight: "400",
    sizes: {
      h1: { fontSize: rem(32), lineHeight: "1.25", fontWeight: "400" },
      h2: { fontSize: rem(28), lineHeight: "1.2857", fontWeight: "400" },
      h3: { fontSize: rem(20), lineHeight: "1.4", fontWeight: "400" },
      h4: { fontSize: rem(16), lineHeight: "1.375", fontWeight: "600" },
      h5: { fontSize: rem(14), lineHeight: "1.2857", fontWeight: "600" },
      h6: { fontSize: rem(12), lineHeight: "1.33", fontWeight: "600" },
    },
  },
  spacing: { xs: rem(8), sm: rem(12), md: rem(16), lg: rem(24), xl: rem(32) },
  radius: { xs: rem(0), sm: rem(4), md: rem(8), lg: rem(8), xl: rem(8) },
  defaultRadius: "xs",
  shadows: {
    xs: "none",
    sm: "0 2px 6px rgb(0 0 0 / 20%)",
    md: "var(--carbon-shadow)",
    lg: "0 4px 8px rgb(0 0 0 / 30%)",
    xl: "var(--carbon-shadow)",
  },
  components: carbonComponents,
});

function tone(name: string, index: number) {
  return `var(--mantine-color-${name}-${index})`;
}

function paletteVariables(dark: boolean) {
  return Object.fromEntries(
    Object.entries(carbonLightColors).flatMap(([name, shades]) => {
      const color = name as CarbonColor;
      const regular = tone(name, CARBON_SHADE);
      const hover = carbonHover[color];
      const active = tone(name, CARBON_ACTIVE_SHADE);
      const ink = name === "gray" ? "var(--carbon-text-1)" : regular;

      return [
        ...shades.map((shade, index) => [
          `--mantine-color-${name}-${index}`,
          shade,
        ]),
        [`--mantine-color-${name}-filled`, regular],
        [`--mantine-color-${name}-filled-hover`, hover],
        [`--mantine-color-${name}-filled-active`, active],
        [
          `--mantine-color-${name}-light`,
          dark
            ? `color-mix(in srgb, ${regular} 20%, transparent)`
            : tone(name, 0),
        ],
        [
          `--mantine-color-${name}-light-hover`,
          dark
            ? `color-mix(in srgb, ${regular} 35%, transparent)`
            : tone(name, 1),
        ],
        [`--mantine-color-${name}-light-color`, ink],
        [`--mantine-color-${name}-text`, ink],
        [`--mantine-color-${name}-outline`, ink],
        [
          `--mantine-color-${name}-outline-hover`,
          `color-mix(in srgb, ${ink} 8%, transparent)`,
        ],
      ];
    }),
  );
}

const dataSteps: Array<[CarbonColor, number]> = [
  ["purple", 6],
  ["cyan", 4],
  ["teal", 6],
  ["magenta", 6],
  ["red", 4],
  ["green", 5],
  ["blue", 7],
  ["orange", 3],
  ["yellow", 2],
  ["gray", 6],
];

function dataVariables() {
  return Object.fromEntries(
    dataSteps.map(([name, index], step) => [
      `--carbon-data-${step + 1}`,
      tone(name, index),
    ]),
  );
}

const semanticVariables = {
  "--mantine-color-default": "transparent",
  "--mantine-color-default-hover": "var(--carbon-button-secondary-hover)",
  "--mantine-color-default-border": "var(--carbon-button-secondary)",
  "--mantine-color-default-color": "var(--carbon-button-secondary)",
  "--mantine-color-disabled": "var(--carbon-field)",
  "--mantine-color-disabled-border": "var(--carbon-border)",
  "--mantine-color-disabled-color": "var(--carbon-text-4)",
  "--mantine-color-error": "var(--mantine-color-red-filled)",
  "--mantine-color-success": "var(--mantine-color-green-4)",
  "--mantine-color-placeholder": "var(--carbon-text-4)",
  "--mantine-primary-color-contrast": "#fff",
  "--carbon-text-secondary": "var(--carbon-text-2)",
  "--carbon-success": "var(--mantine-color-green-4)",
  "--carbon-warning": "var(--mantine-color-yellow-2)",
  "--carbon-danger": "var(--mantine-color-red-filled)",
  "--carbon-text-on-color": "#fff",
};

export const carbonCssVariablesResolver: CSSVariablesResolver = () => ({
  variables: staticVariables,
  light: {
    ...semanticVariables,
    ...paletteVariables(false),
    ...dataVariables(),
    "--mantine-color-body": "var(--carbon-bg)",
    "--mantine-color-text": "var(--carbon-text-1)",
    "--mantine-color-dimmed": "var(--carbon-text-3)",
    "--mantine-color-anchor": "var(--mantine-color-blue-filled)",
    "--carbon-text-1": "#161616",
    "--carbon-text-2": "#525252",
    "--carbon-text-3": "#6f6f6f",
    "--carbon-text-4": "rgb(22 22 22 / 40%)",
    "--carbon-bg": "#f4f4f4",
    "--carbon-surface": "#ffffff",
    "--carbon-popup": "#ffffff",
    "--carbon-field": "#f4f4f4",
    "--carbon-hover": "#e8e8e8",
    "--carbon-layer-accent": "#e0e0e0",
    "--carbon-border": "#e0e0e0",
    "--carbon-border-strong": "#8d8d8d",
    "--carbon-toggle-off": "#8d8d8d",
    "--carbon-button-secondary": "#393939",
    "--carbon-button-secondary-hover": "#474747",
    "--carbon-button-secondary-active": "#6f6f6f",
    "--carbon-mask": "rgb(22 22 22 / 50%)",
    "--carbon-tooltip-bg": "#393939",
    "--carbon-tooltip-text": "#fff",
    "--carbon-icon-inverse": "#fff",
    "--carbon-link": "var(--mantine-color-blue-filled)",
    "--carbon-highlight": "#edf5ff",
  },
  dark: {
    ...semanticVariables,
    ...paletteVariables(true),
    ...dataVariables(),
    "--mantine-color-body": "var(--carbon-bg)",
    "--mantine-color-text": "var(--carbon-text-1)",
    "--mantine-color-dimmed": "var(--carbon-text-3)",
    "--mantine-color-anchor": "var(--mantine-color-blue-3)",
    "--carbon-text-1": "#f4f4f4",
    "--carbon-text-2": "#c6c6c6",
    "--carbon-text-3": "#a8a8a8",
    "--carbon-text-4": "rgb(244 244 244 / 40%)",
    "--carbon-bg": "#161616",
    "--carbon-surface": "#262626",
    "--carbon-popup": "#262626",
    "--carbon-field": "#262626",
    "--carbon-hover": "#333333",
    "--carbon-layer-accent": "#393939",
    "--carbon-border": "#393939",
    "--carbon-border-strong": "#6f6f6f",
    "--carbon-toggle-off": "#6f6f6f",
    "--carbon-button-secondary": "#6f6f6f",
    "--carbon-button-secondary-hover": "#5e5e5e",
    "--carbon-button-secondary-active": "#393939",
    "--carbon-mask": "rgb(22 22 22 / 50%)",
    "--carbon-tooltip-bg": "#f4f4f4",
    "--carbon-tooltip-text": "#161616",
    "--carbon-icon-inverse": "#161616",
    "--carbon-link": "var(--mantine-color-blue-3)",
    "--carbon-highlight": "#002d9c",
  },
});
