import * as React from "react";

import { App as AntApp, ConfigProvider, theme } from "antd";

import { THEME_STORAGE_KEY } from "../constants";
import { applyDomTheme } from "../utils";

export type ThemeState = {
    dark: boolean;
    toggleDark: () => void;
};

export const ThemeContext = React.createContext<ThemeState>({ dark: false, toggleDark: () => undefined });

const readInitialTheme = (): boolean => {
    try {
        return localStorage.getItem(THEME_STORAGE_KEY) === "dark";
    } catch {
        return false;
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
                        colorPrimary: dark ? "#E0A4B5" : "#7B3045",
                        colorLink: dark ? "#F0E6EA" : "#39202B",
                        colorLinkHover: dark ? "#E0A4B5" : "#7B3045",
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
