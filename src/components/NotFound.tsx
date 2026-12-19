import * as React from "react";

import { Link } from "react-router-dom";

import { Button, Result } from "antd";

const NotFound: React.FunctionComponent = () => (
    <Result
        status="404"
        title="Page not found"
        subTitle="The requested page does not exist in this application."
        extra={
            <Button type="primary">
                <Link to="/">Back home</Link>
            </Button>
        }
    />
);

export default NotFound;
