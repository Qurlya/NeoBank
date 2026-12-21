import { Link } from "react-router-dom";
import { ROUTES } from "@/app/routes/RoutesConst.ts";
import neoflexLogo from "@/shared/assets/images/neoflex-logo.png";
import "./Footer.scss";

const footerItems = [
    "About bank",
    "Ask a Question",
    "Quality of service",
    "Requisites",
    "Press center",
    "Bank career",
    "Investors",
    "Analytics",
    "Business and processes",
    "Compliance and business ethics",
];

export const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer__container">
                <div className="footer__top">
                    <Link to={ ROUTES.HOME } className="footer__logo-link" aria-label="Neoflex home">
                        <img
                            src={ neoflexLogo }
                            alt="Neoflex"
                            className="footer__logo"
                        />
                    </Link>

                    <div className="footer__contacts">
                        <a href="tel:+74959842513" className="footer__phone">
                            +7 (495) 984 25 13
                        </a>
                        <a href="mailto:info@neoflex.ru" className="footer__email">
                            info@neoflex.ru
                        </a>
                    </div>
                </div>

                <ul className="footer__list">
                    { footerItems.map(( label ) => (
                        <li key={ label }>{ label }</li>
                    )) }
                </ul>

                <hr className="footer__divider" />

                <p className="footer__cookies">
                    We use cookies to personalize our services and improve the user experience of our website. Cookies are small files containing information about
                    previous visits to a website. If you do not want to use cookies, please change your browser settings
                </p>
            </div>
        </footer>
    );
};
