import Button from "../../common/Button/Button";
import Logo from "./components/Logo/Logo";

import "./header.css";

function Header() {
    return (
        <header>
            <Logo />
            <Button buttonText="LOGIN" />
        </header>
    );
}

export default Header;
