import * as React from "react";

import { Link, useLocation } from "react-router-dom";

import { Layout, Menu, Typography } from "antd";

import styles from "./appLayout.module.scss";

const { Content, Footer, Header } = Layout;

export const AppLayout: React.FunctionComponent<{ children: React.ReactNode }> = (props) => {
    const location = useLocation();
    const selectedKey = location.pathname === "/about" ? "about" : "home";

    return (
        <Layout className="app-layout">
            <Header>
                <Typography.Link href="/" className={styles.appLogo}>
                    Webcannon
                </Typography.Link>
                <Menu theme="dark" mode="horizontal" selectedKeys={[selectedKey]} className={styles.menu}>
                    <Menu.Item key="home">
                        <Link to="/">Home</Link>
                    </Menu.Item>
                    <Menu.Item key="about">
                        <Link to="/about">About</Link>
                    </Menu.Item>
                </Menu>
            </Header>
            <Content>{props.children}</Content>
            <Footer>
                <Typography.Text>Built with the webcannon template.</Typography.Text>
            </Footer>
        </Layout>
    );
};

export default AppLayout;