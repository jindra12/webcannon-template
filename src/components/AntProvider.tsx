import * as React from "react";

import { App as AntApp, ConfigProvider, theme } from "antd";

import { THEME_STORAGE_KEY } from "../constants";
import { applyDomTheme } from "../utils";

export type ThemeState = {
    dark: boolean;
    toggleDark: () => void;
};

export const ThemeContext = React.createContext<ThemeState>({ dark: false, toggleDark: () => undefined });

// Dark mode is the default look; light is the explicit opt-out.
const readInitialTheme = (): boolean => {
    try {
        return localStorage.getItem(THEME_STORAGE_KEY) !== "light";
    } catch {
        return true;
    }
};

export const AntProvider: React.FunctionComponent<{ children: React.ReactNode }> = (props) => {
    const [dark, setDark] = React.useState(readInitialTheme);

    React.useEffect(() => {
        applyDomTheme(dark);
    }, [dark]);

    const toggleDark = () => {
        const next = !dark;
        localStorage.setItem(THEME_STORAGE_KEY, next ? "dark" : "light");
        setDark(next);
    };

    return (
        <ThemeContext.Provider value={{ dark, toggleDark }}>
            <ConfigProvider
                theme={{
                    algorithm: dark ? theme.darkAlgorithm : theme.defaultAlgorithm,
                    token: {
                        colorPrimary: dark ? "#9CC79A" : "#4C7A48",
                        // Links read as text color (underline carries them), never antd blue.
                        colorLink: dark ? "#F5EFE4" : "#3E2B1E",
                        colorLinkHover: dark ? "#9CC79A" : "#4C7A48",
                        fontSize: 17,
                    },
                }}
            >
                <AntApp>{props.children}</AntApp>
            </ConfigProvider>
        </ThemeContext.Provider>
    );
};

export default AntProvider;
