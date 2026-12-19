const home = {
    route: "/",
    getLink: () => "/",
};

const notFound = {
    route: "*",
    getLink: () => "/",
};

export const routes = {
    home,
    notFound,
};
