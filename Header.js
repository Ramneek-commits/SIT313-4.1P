import React from 'react';
import { Menu } from 'semantic-ui-react';

const Header = () => (
    <Menu inverted>
        <Menu.Item header>DEV@Deakin</Menu.Item>
        <Menu.Item name="Home" />
        <Menu.Item name="About" />
        <Menu.Item name="Contact" />
    </Menu>
);

export default Header;
