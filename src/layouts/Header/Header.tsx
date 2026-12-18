import { Link } from 'react-router-dom';
import { Button } from '@/shared/ui/Button/Button.tsx';
import './Header.scss';
import {ROUTES} from "@/app/routes/RoutesConst.ts";

export const Header = () => {
    return (
        <header className="header">
            <div className="container header__container">
                <Link to={ROUTES.HOME} className="header__logo">
                    NeoBank
                </Link>
                {/* TODO: Replace mock buttons with NavLink when routes are added */}
                <nav className="header__nav" aria-label="Main navigation">
                    <ul className="header__list">
                        <li className="header__item">
                            <button type="button" className="header__link">
                                Credit card
                            </button>
                        </li>
                        <li className="header__item">
                            <button type="button" className="header__link">
                                Product
                            </button>
                        </li>
                        <li className="header__item">
                            <button type="button" className="header__link">
                                Account
                            </button>
                        </li>
                        <li className="header__item">
                            <button type="button" className="header__link">
                                Resources
                            </button>
                        </li>
                    </ul>
                </nav>

                <Button>Online Bank</Button>
            </div>
        </header>
    );
};
