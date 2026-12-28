/// <reference types="@electron-forge/plugin-vite/forge-vite-env" />
declare module '*.css';

declare module '*.png' {
  const src: string;
  export default src;
}

interface Window {
  titleBarOverlay: {
    setVisible: (visible: boolean) => void;
  };
}
