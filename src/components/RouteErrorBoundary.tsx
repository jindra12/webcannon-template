import * as React from "react";

import { Button, Result } from "antd";

type RouteErrorBoundaryState = {
    error: Error | null;
};

export class RouteErrorBoundary extends React.Component<{ children: React.ReactNode }, RouteErrorBoundaryState> {
    state: RouteErrorBoundaryState = { error: null };

    static getDerivedStateFromError(error: Error): RouteErrorBoundaryState {
        return { error };
    }

    render() {
        if (this.state.error) {
            return (
                <Result
                    status="error"
                    title="Something went wrong"
                    subTitle={this.state.error.message}
                    extra={
                        <Button type="primary" onClick={() => this.setState({ error: null })}>
                            Try again
                        </Button>
                    }
                />
            );
        }

        return this.props.children;
    }
}
