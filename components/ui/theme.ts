import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const config = defineConfig({
  globalCss: {
    body: {
      bg: { base: "gray.50", _dark: "gray.900" },
    },
  },
  theme: {
    tokens: {
      colors: {
        brand: {
          50: { value: "#eefcf6" },
          100: { value: "#d3f6e6" },
          200: { value: "#a7edd0" },
          300: { value: "#6fdcb6" },
          400: { value: "#3cc49a" },
          500: { value: "#1ea981" },
          600: { value: "#128a6a" },
          700: { value: "#106f57" },
          800: { value: "#115947" },
          900: { value: "#10493c" },
          950: { value: "#052a22" },
        },
      },
    },
    semanticTokens: {
      colors: {
        brand: {
          solid: { value: "{colors.brand.600}" },
          contrast: { value: "white" },
          fg: { value: "{colors.brand.700}" },
          muted: { value: "{colors.brand.100}" },
          subtle: { value: "{colors.brand.50}" },
          emphasized: { value: "{colors.brand.300}" },
          focusRing: { value: "{colors.brand.500}" },
        },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);
