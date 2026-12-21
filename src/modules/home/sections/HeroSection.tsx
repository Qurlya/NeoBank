import { Button } from "@/shared/ui/Button/Button";
import card1 from "@/modules/home/assets/images/cards/card-1.jpg";
import card2 from "@/modules/home/assets/images/cards/card-2.jpg";
import card3 from "@/modules/home/assets/images/cards/card-3.jpg";
import card4 from "@/modules/home/assets/images/cards/card-4.jpg";
import "./HeroSection.scss";

const CARD_IMAGES = [
    { id: 1, src: card1, alt: "NeoBank card design 1" },
    { id: 2, src: card2, alt: "NeoBank card design 2" },
    { id: 3, src: card3, alt: "NeoBank card design 3" },
    { id: 4, src: card4, alt: "NeoBank card design 4" },
];

export const HeroSection = () => {
    return (
        <section className="hero">
            <div className="container hero__container">
                <div className="hero__content">
                    <h1 className="hero__title">
                        Choose the design you like and apply for card right now
                    </h1>
                    <Button>
                        Choose the card
                    </Button>
                </div>

                <div className="hero__cards">
                    { CARD_IMAGES.map(( card ) => (
                        <img
                            key={ card.id }
                            src={ card.src }
                            alt={ card.alt }
                            className="hero__card"
                        />
                    )) }
                </div>
            </div>
        </section>
    );
};
