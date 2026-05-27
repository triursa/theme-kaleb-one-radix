/**
 * Curated palette configurations for the Radix Themes showcase.
 * Each palette defines a complete Radix Theme config.
 *
 * These configs are also exported as consumable modules for other
 * kaleb.one projects that adopt Radix: import { palettes } from '@kaleb-one/theme-radix'
 */

export const palettes = {
  obsidian: {
    id: 'obsidian',
    name: 'Obsidian',
    accentColor: 'blue',
    appearance: 'dark',
    radius: 'medium',
    scaling: '100%',
    grayColor: 'slate',
    description: 'Cool, professional — matches the kaleb.one M3 Obsidian spirit',
    tagline: 'Deep slate + electric blue accent',
  },
  crimson: {
    id: 'crimson',
    name: 'Crimson',
    accentColor: 'red',
    appearance: 'dark',
    radius: 'medium',
    scaling: '100%',
    grayColor: 'slate',
    description: 'Warm, energetic — evaluates red accent for admin surfaces',
    tagline: 'Warm darkness + bold red accent',
  },
  mint: {
    id: 'mint',
    name: 'Mint',
    accentColor: 'mint',
    appearance: 'dark',
    radius: 'large',
    scaling: '100%',
    grayColor: 'slate',
    description: 'Fresh, softer — larger radius and green-family accent',
    tagline: 'Soft curves + fresh green accent',
  },
  iris: {
    id: 'iris',
    name: 'Iris',
    accentColor: 'iris',
    appearance: 'dark',
    radius: 'full',
    scaling: '105%',
    grayColor: 'slate',
    description: 'Deep purple, pill-shaped — bold radius and larger scaling',
    tagline: 'Bold pills + rich purple accent',
  },
};

/** Get ordered list of palette IDs */
export const paletteOrder = ['obsidian', 'crimson', 'mint', 'iris'];

/** Get all palettes as an ordered array */
export const paletteList = paletteOrder.map((id) => palettes[id]);

/**
 * Generate a Radix Theme provider config from a palette.
 * Useful for importing into other kaleb.one projects.
 */
export function getThemeConfig(paletteId, overrides = {}) {
  const palette = palettes[paletteId];
  if (!palette) throw new Error(`Unknown palette: ${paletteId}`);
  return {
    accentColor: overrides.accentColor ?? palette.accentColor,
    appearance: overrides.appearance ?? palette.appearance,
    radius: overrides.radius ?? palette.radius,
    scaling: overrides.scaling ?? palette.scaling,
    grayColor: overrides.grayColor ?? palette.grayColor,
  };
}

export default palettes;