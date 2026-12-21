import worldMap from "@/shared/assets/images/huge-global.svg";
import "./MapSection.scss";


export const MapSection = () => {
    return (
        <section className="map-section" aria-labelledby="mapTitle">
            <div className="container map-section__container">
                <div className="map-section__header">
                    <h2 className="map-section__title" id="mapTitle">
                        You can use our services anywhere in the world
                    </h2>
                    <p className="map-section__subtitle">
                        Withdraw and transfer money online through our application
                    </p>
                </div>

                <div className="map-section__media">
                    <img
                        src={ worldMap }
                        alt="World map showing NeoBank service availability"
                        className="map-section__image"
                    />
                </div>
            </div>
        </section>
    );
};
