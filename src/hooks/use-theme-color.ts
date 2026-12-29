import React from 'react';
import {
  convertHexColorToHsv,
  convertHsvColorToHex,
  getSecondaryThemeColor,
  themeColorPresets,
} from '../utils/theme-color';

const themeColorStorageKey = 'lamarin-theme-color';
const secondaryThemeColorStorageKey = 'lamarin-theme-secondary-color';
const defaultThemeColorHsv = { hue: 245, saturation: 0.78, brightness: 0.88 };

function readSavedThemeColor(): string | null {
  const savedColor = window.localStorage.getItem(themeColorStorageKey);
  return savedColor && /^#[0-9a-f]{6}$/i.test(savedColor) ? savedColor : null;
}

export function useThemeColor() {
  const [themeColor, setThemeColor] = React.useState(readSavedThemeColor);
  const [hasPendingThemeChange, setHasPendingThemeChange] =
    React.useState(false);
  const initialHsv = themeColor ? convertHexColorToHsv(themeColor) : null;
  const [hue, setHue] = React.useState(
    initialHsv?.hue ?? defaultThemeColorHsv.hue,
  );
  const [saturation, setSaturation] = React.useState(
    initialHsv?.saturation ?? defaultThemeColorHsv.saturation,
  );
  const [brightness, setBrightness] = React.useState(
    initialHsv?.brightness ?? defaultThemeColorHsv.brightness,
  );

  React.useEffect(() => {
    if (themeColor) {
      const secondaryColor = getSecondaryThemeColor(themeColor);
      document.documentElement.style.setProperty('--theme-color', themeColor);
      document.documentElement.style.setProperty(
        '--theme-secondary-color',
        secondaryColor,
      );
      window.localStorage.setItem(themeColorStorageKey, themeColor);
      window.localStorage.setItem(
        secondaryThemeColorStorageKey,
        secondaryColor,
      );
      return;
    }

    document.documentElement.style.removeProperty('--theme-color');
    document.documentElement.style.removeProperty('--theme-secondary-color');
    window.localStorage.removeItem(themeColorStorageKey);
    window.localStorage.removeItem(secondaryThemeColorStorageKey);
  }, [themeColor]);

  const applySavedThemeColor = (savedColor: string | null) => {
    setHasPendingThemeChange(false);

    if (!savedColor) {
      setHue(defaultThemeColorHsv.hue);
      setSaturation(defaultThemeColorHsv.saturation);
      setBrightness(defaultThemeColorHsv.brightness);
      setThemeColor(null);
      return;
    }

    const savedHsv = convertHexColorToHsv(savedColor);
    setHue(savedHsv.hue);
    setSaturation(savedHsv.saturation);
    setBrightness(savedHsv.brightness);
    setThemeColor(savedColor);
  };

  const updateColorFromSaturationAndBrightness = (
    nextSaturation: number,
    nextBrightness: number,
  ) => {
    setHasPendingThemeChange(true);
    setSaturation(nextSaturation);
    setBrightness(nextBrightness);
    setThemeColor(convertHsvColorToHex(hue, nextSaturation, nextBrightness));
  };

  const updateColorFromPointer = (
    event: React.PointerEvent<HTMLDivElement>,
  ) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const nextSaturation = Math.max(
      0,
      Math.min(1, (event.clientX - bounds.left) / bounds.width),
    );
    const nextBrightness = Math.max(
      0.08,
      Math.min(1, 1 - (event.clientY - bounds.top) / bounds.height),
    );
    updateColorFromSaturationAndBrightness(nextSaturation, nextBrightness);
  };

  const selectThemeColorPreset = (color: string) => {
    setHasPendingThemeChange(true);
    const selectedHsv = convertHexColorToHsv(color);
    setHue(selectedHsv.hue);
    setSaturation(selectedHsv.saturation);
    setBrightness(selectedHsv.brightness);
    setThemeColor(color);
  };

  const selectAdjacentThemeColorPreset = (direction: -1 | 1) => {
    const currentIndex = themeColorPresets.findIndex(
      (preset) => preset.color === themeColor,
    );
    const selectedIndex =
      (currentIndex + direction + themeColorPresets.length) %
      themeColorPresets.length;
    selectThemeColorPreset(themeColorPresets[selectedIndex].color);
  };

  const resetThemeColor = () => {
    setHasPendingThemeChange(true);
    setHue(defaultThemeColorHsv.hue);
    setSaturation(defaultThemeColorHsv.saturation);
    setBrightness(defaultThemeColorHsv.brightness);
    setThemeColor(null);
  };

  return {
    applySavedThemeColor,
    brightness,
    hasPendingThemeChange,
    hue,
    resetThemeColor,
    saturation,
    selectAdjacentThemeColorPreset,
    selectThemeColorPreset,
    themeColor,
    updateColorFromPointer,
    updateColorFromSaturationAndBrightness,
  };
}
