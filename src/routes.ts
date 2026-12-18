const home = {
    route: "/",
    getLink: () => "/",
};

const about = {
    route: "/about",
    getLink: () => "/about",
};

const notFound = {
    route: "*",
    getLink: () => "/",
};

export const routes = {
    about,
    home,
    notFound,
};