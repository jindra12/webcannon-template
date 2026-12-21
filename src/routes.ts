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

const articleDraft = {
    route: "/articles/:id/:draftId",
    getLink: (id: string, draftId: string) => `/articles/${id}/${draftId}`,
};

const notFound = {
    route: "*",
    getLink: () => "/",
};

export const routes = {
    home,
    articles,
    articleDetail,
    articleDraft,
    notFound,
};
