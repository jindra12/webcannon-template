import * as React from "react";

import type { AppProps } from "next/app";

import { AntProvider } from "../components/AntProvider";

import "../index.scss";

const App = (props: AppProps) => {
    React.useEffect(() => {
        // Hides the pre-hydration public-content fallback once the app is live.
        document.body.classList.add("js-ready");
    }, []);

    return (
        <AntProvider>
            <props.Component {...props.pageProps} />
        </AntProvider>
    );
};

export default App;
