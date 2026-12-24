import * as React from "react";

import { MenuOutlined, ShoppingOutlined } from "@ant-design/icons";
import { Avatar, Button, Drawer, Dropdown, Layout } from "antd";

import styles from "./appetite.module.scss";
import { Artwork } from "./Artwork";
import { ThemeToggle } from "./ThemeToggle";

const { Content, Footer, Header } = Layout;

const navigation = [
    { href: "#cautionary-tales", label: "Cautionary tales" },
    { href: "#bot-criticism", label: "Bot criticism" },
    { href: "#aspirations", label: "Aspirations" },
];

const purchaseItems = [
    { key: "kindle", label: <a href="#">Kindle</a> },
    { key: "google", label: <a href="#">Google Books</a> },
];

export const AppLayout: React.FunctionComponent<{ children: React.ReactNode }> = (props) => {
    const [menuOpen, setMenuOpen] = React.useState(false);

    return (
        <Layout className={styles.layout}>
            <Header className={styles.header}>
                <div className={styles.headerLeft}>
                    <a className={styles.brand} href="/">
                        <Avatar aria-hidden="true" className={styles.logo} src="/images/appetite/bowl-640.webp" size={32} />
                        Hans Heinrich
                    </a>
                    <nav aria-label="Main navigation">
                        <ul className={styles.desktopNav}>
                            {navigation.map((item) => (
                                <li key={item.href}>
                                    <a className={styles.navLink} href={item.href}>{item.label}</a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
                <div className={styles.headerActions}>
                    <Dropdown menu={{ items: purchaseItems }} trigger={["click"]}>
                        <Button className={styles.buyNow} icon={<ShoppingOutlined aria-hidden="true" />} type="primary">Buy now</Button>
                    </Dropdown>
                    <ThemeToggle />
                    <Button
                        aria-label="Open menu"
                        className={styles.menuButton}
                        icon={<MenuOutlined aria-hidden="true" />}
                        onClick={() => setMenuOpen(true)}
                        type="text"
                    />
                </div>
            </Header>
            <Content>{props.children}</Content>
            <Footer className={styles.footer}>
                <nav aria-label="Purchase and contact">
                    <ul className={styles.footerLinks}>
                        <li><a href="#">Get On Kindle</a></li>
                        <li><a href="#">Get On Google Books</a></li>
                        <li><a href="mailto:hans.heinrich.appetite@gmail.com">E-mail me</a></li>
                        <li><a href="https://x.com/hansheinrichapp">Visit me on X</a></li>
                        <li><a href="https://www.reddit.com/user/Hans_Heinrich_App/">Visit me on Reddit</a></li>
                    </ul>
                </nav>
                <Artwork className={styles.footerImage} name="leek" />
            </Footer>
            <Drawer
                onClose={() => setMenuOpen(false)}
                open={menuOpen}
                placement="right"
                title="Navigation"
                width={280}
            >
                <nav aria-label="Mobile navigation">
                    <ul className={styles.drawerNav}>
                        {navigation.map((item) => (
                            <li key={item.href}>
                                <a href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
                            </li>
                        ))}
                        <li><a href="#" onClick={() => setMenuOpen(false)}>Kindle</a></li>
                        <li><a href="#" onClick={() => setMenuOpen(false)}>Google Books</a></li>
                    </ul>
                </nav>
            </Drawer>
        </Layout>
    );
};

export default AppLayout;
