import * as React from "react";

import type { AppProps } from "next/app";

import { AntProvider } from "../components/AntProvider";

import "../index.scss";

const App = (props: AppProps) => {
    return (
        <AntProvider>
            <props.Component {...props.pageProps} />
        </AntProvider>
    );
};

export default App;
