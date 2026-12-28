export type HsvColor = {
  hue: number;
  saturation: number;
  brightness: number;
};

export const themeColorPresets = [
  { name: 'Pearl', color: '#dedbd3' },
  { name: 'Blush', color: '#d783a6' },
  { name: 'Rose', color: '#d65c83' },
  { name: 'Coral', color: '#e66a5b' },
  { name: 'Amber', color: '#e8a13c' },
  { name: 'Lime', color: '#c1c83d' },
  { name: 'Mint', color: '#31b88f' },
  { name: 'Sky', color: '#529bd2' },
  { name: 'Violet', color: '#8271a8' },
];

export function convertHexColorToHsv(hexColor: string): HsvColor {
  const red = Number.parseInt(hexColor.slice(1, 3), 16) / 255;
  const green = Number.parseInt(hexColor.slice(3, 5), 16) / 255;
  const blue = Number.parseInt(hexColor.slice(5, 7), 16) / 255;
  const maximum = Math.max(red, green, blue);
  const minimum = Math.min(red, green, blue);
  const delta = maximum - minimum;
  let hue = 0;

  if (delta) {
    if (maximum === red) hue = ((green - blue) / delta) % 6;
    else if (maximum === green) hue = (blue - red) / delta + 2;
    else hue = (red - green) / delta + 4;
    hue *= 60;
    if (hue < 0) hue += 360;
  }

  return {
    hue,
    saturation: maximum === 0 ? 0 : delta / maximum,
    brightness: maximum,
  };
}

export function convertHsvColorToHex(
  hue: number,
  saturation: number,
  brightness: number,
): string {
  const chroma = brightness * saturation;
  const hueSection = hue / 60;
  const secondary = chroma * (1 - Math.abs((hueSection % 2) - 1));
  const offset = brightness - chroma;
  const channels =
    hueSection < 1
      ? [chroma, secondary, 0]
      : hueSection < 2
        ? [secondary, chroma, 0]
        : hueSection < 3
          ? [0, chroma, secondary]
          : hueSection < 4
            ? [0, secondary, chroma]
            : hueSection < 5
              ? [secondary, 0, chroma]
              : [chroma, 0, secondary];

  return `#${channels
    .map((channel) =>
      Math.round((channel + offset) * 255)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;
}

export function getSecondaryThemeColor(primaryColor: string): string {
  const { hue, saturation, brightness } = convertHexColorToHsv(primaryColor);
  return convertHsvColorToHex(
    (hue + 28) % 360,
    saturation * 0.56,
    Math.min(1, Math.max(0.55, brightness * 1.06)),
  );
}
