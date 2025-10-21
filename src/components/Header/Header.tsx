import Button from "../../common/Button/Button";
import Logo from "./components/Logo/Logo";

import { LOGIN_TEXT } from "../../constants";

import "./header.css";

function Header() {
    return (
        <header className="header">
            <Logo />
            <Button buttonText={LOGIN_TEXT} className="primary-button" />
        </header>
    );
}

export default Header;
