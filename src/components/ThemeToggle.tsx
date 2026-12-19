import * as React from "react";

import { MoonOutlined, SunOutlined } from "@ant-design/icons";
import { Button } from "antd";

import { ThemeContext } from "./AntProvider";

export const ThemeToggle: React.FunctionComponent = () => {
    const themeState = React.useContext(ThemeContext);

    return (
        <Button
            aria-label={themeState.dark ? "Switch to light mode" : "Switch to dark mode"}
            icon={themeState.dark ? <SunOutlined /> : <MoonOutlined />}
            onClick={themeState.toggleDark}
            shape="circle"
            type="text"
        />
    );
};

export default ThemeToggle;
