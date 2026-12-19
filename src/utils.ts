import { THEME_STORAGE_KEY } from "./constants";

export const applyDomTheme = (dark: boolean): void => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
};

export const readStoredTheme = (): boolean => {
    return localStorage.getItem(THEME_STORAGE_KEY) === "dark";
};
