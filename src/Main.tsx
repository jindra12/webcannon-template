import * as React from "react";

import { Route, Routes } from "react-router-dom";

import { RouteErrorBoundary } from "./components/RouteErrorBoundary";
import { RouteSurfaceSkeleton } from "./components/RouteSurfaceSkeleton";
import { routes } from "./routes";

const Home = React.lazy(() => import("./components/Home"));
const About = React.lazy(() => import("./components/About"));
const NotFound = React.lazy(() => import("./components/NotFound"));
const AppLayout = React.lazy(() => import("./components/AppLayout"));

const suspense = (Component: React.FunctionComponent) => () => (
    <RouteErrorBoundary>
        <React.Suspense fallback={<RouteSurfaceSkeleton />}>
            <Component />
        </React.Suspense>
    </RouteErrorBoundary>
);

export const Main: React.FunctionComponent = () => {
    return (
        <React.Suspense fallback={<RouteSurfaceSkeleton />}>
            <AppLayout>
                <Routes>
                    <Route Component={suspense(Home)} path={routes.home.route} />
                    <Route Component={suspense(About)} path={routes.about.route} />
                    <Route Component={suspense(NotFound)} path={routes.notFound.route} />
                </Routes>
            </AppLayout>
        </React.Suspense>
    );
};

export default Main;