const home = {
    route: "/",
    getLink: () => "/",
};

const articles = {
    route: "/articles",
    getLink: () => "/articles",
};

const articleDetail = {
    route: "/articles/:id",
    getLink: (id: string) => `/articles/${id}`,
};

const notFound = {
    route: "*",
    getLink: () => "/",
};

export const routes = {
    home,
    articles,
    articleDetail,
    notFound,
};
