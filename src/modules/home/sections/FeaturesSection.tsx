import illustration from "@/shared/assets/images/feature-illustration.png";
import checkIcon from "@/shared/assets/icons/check-circle.svg";
import "./FeaturesSection.scss";

const FEATURES_LIST = [
    "Powerfull online protection.",
    "Cashback without borders.",
    "Personal design",
    "Work anywhere in the world",
];

export const FeaturesSection = () => {
    return (
        <section className="features">
            <div className="container features__container">
                <div className="features__media">
                    <img
                        src={ illustration }
                        alt="User exploring NeoBank features on a laptop"
                        className="features__image"
                    />
                </div>

                <div className="features__content">
                    <h2 className="features__title">
                        We Provide Many Features You Can Use
                    </h2>
                    <p className="features__subtitle">
                        You can explore the features that we provide with fun and have their own functions each feature
                    </p>

                    <ul className="features__list">
                        { FEATURES_LIST.map(( item ) => (
                            <li key={ item } className="features__item">
                                <img
                                    src={ checkIcon }
                                    alt=""
                                    aria-hidden="true"
                                    className="features__icon"
                                />
                                <span>{ item }</span>
                            </li>
                        )) }
                    </ul>
                </div>
            </div>
        </section>
    );
};
