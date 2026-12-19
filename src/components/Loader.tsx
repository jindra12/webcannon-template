import * as React from "react";

import { Alert, Button, Result, Spin } from "antd";

export interface LoaderProps {
    children: React.ReactNode;
    error?: Error | null;
    isLoading?: boolean;
    onRetry?: () => void;
}

export const Loader: React.FunctionComponent<LoaderProps> = (props) => {
    if (props.isLoading) {
        return <Spin />;
    }

    if (props.error && !props.children) {
        return (
            <Result
                status="error"
                title={props.error.message || "Failed to load"}
                subTitle={
                    props.onRetry ? (
                        <Button type="primary" onClick={props.onRetry}>
                            Retry
                        </Button>
                    ) : undefined
                }
            />
        );
    }

    return (
        <>
            {props.children}
            {props.error && (
                <Alert
                    type="warning"
                    showIcon
                    message="Refresh failed. The loaded data has been kept. Retry to update."
                />
            )}
        </>
    );
};
