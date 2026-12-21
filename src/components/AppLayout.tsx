import * as React from "react";

import { MenuOutlined, PrinterOutlined } from "@ant-design/icons";
import { Button, Drawer, Layout, Space, Typography } from "antd";

import { PERSON_NAME } from "../constants";

import styles from "./appLayout.module.scss";
import { ThemeToggle } from "./ThemeToggle";

const { Content, Footer, Header } = Layout;

export const AppLayout: React.FunctionComponent<{ children: React.ReactNode }> = (props) => {
    const [menuOpen, setMenuOpen] = React.useState(false);
    return (
        <Layout className={`app-layout ${styles.layout}`}>
            <Header className={styles.header}>
                <Typography.Link className={styles.brand} href="/">
                    {/* Site mark doubles as logo; both it and the name link home. */}
                    <img alt="" aria-hidden className={styles.logo} height={24} src="/favicon.svg" width={24} />
                    {PERSON_NAME}
                </Typography.Link>
                <Space>
                    <Typography.Link className={`${styles.navLink} ${styles.desktopNav}`} href="/articles">Articles</Typography.Link>
                    <ThemeToggle />
                    {/* Mobile: hamburger opens the same actions that crowd the desktop header. */}
                    <Button
                        aria-label="Menu"
                        className={styles.menuButton}
                        icon={<MenuOutlined />}
                        onClick={() => setMenuOpen(true)}
                        type="text"
                    />
                    <Button
                        className={styles.printButton}
                        icon={<PrinterOutlined />}
                        onClick={() => window.print()}
                        type="primary"
                    >
                        Download PDF
                    </Button>
                </Space>
            </Header>
            <Content>{props.children}</Content>
            <Footer className={styles.footer}>
                <Typography.Text>
                    Jan Jindráček · Prague · built with the webcannon template and a private AI rig.
                </Typography.Text>
            </Footer>
            <div className={styles.antihero}>
                <picture>
                    <source
                        media="(min-width: 1024px)"
                        sizes="100vw"
                        srcSet="/images/antihero-1920.webp 1920w, /images/antihero-2560.webp 2560w"
                        type="image/webp"
                    />
                    <img
                        alt=""
                        aria-hidden
                        className={styles.antiheroImage}
                        decoding="async"
                        height={1536}
                        loading="lazy"
                        src="/images/antihero-mobile.webp"
                        width={2560}
                    />
                </picture>
            </div>
            <Drawer onClose={() => setMenuOpen(false)} open={menuOpen} placement="right" width={260}>
                <Space direction="vertical" size="middle" style={{ width: "100%" }}>
                    <Typography.Link href="/articles" onClick={() => setMenuOpen(false)}>Articles</Typography.Link>
                    <Button block icon={<PrinterOutlined />} onClick={() => window.print()} type="primary">
                        Download PDF
                    </Button>
                </Space>
            </Drawer>
        </Layout>
    );
};

export default AppLayout;
