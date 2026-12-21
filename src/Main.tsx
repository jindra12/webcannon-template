import * as React from "react";

import { BrowserRouter, Route, Routes } from "react-router-dom";

import { RouteErrorBoundary } from "./components/RouteErrorBoundary";
import { RouteSurfaceSkeleton } from "./components/RouteSurfaceSkeleton";
import { routes } from "./routes";

const Home = React.lazy(() => import("./components/Home"));
const Articles = React.lazy(() => import("./components/Articles"));
const ArticleDetail = React.lazy(() => import("./components/ArticleDetail"));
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
            <BrowserRouter>
                <AppLayout>
                    <Routes>
                        <Route Component={suspense(Home)} path={routes.home.route} />
                        <Route Component={suspense(Articles)} path={routes.articles.route} />
                        <Route Component={suspense(ArticleDetail)} path={routes.articleDraft.route} />
                        <Route Component={suspense(ArticleDetail)} path={routes.articleDetail.route} />
                        <Route Component={suspense(NotFound)} path={routes.notFound.route} />
                    </Routes>
                </AppLayout>
            </BrowserRouter>
        </React.Suspense>
    );
};

export default Main;
