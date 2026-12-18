import * as React from "react";

import { Skeleton } from "antd";

export const RouteSurfaceSkeleton: React.FunctionComponent = () => (
    <Skeleton active paragraph={{ rows: 6 }} />
);