import * as React from "react";

import { App as AntApp, ConfigProvider } from "antd";

export const AntProvider: React.FunctionComponent<{ children: React.ReactNode }> = (props) => {
    return (
        <ConfigProvider>
            <AntApp>{props.children}</AntApp>
        </ConfigProvider>
    );
};