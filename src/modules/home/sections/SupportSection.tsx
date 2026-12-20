import type { SubmitEvent } from "react";
import mailIcon from "@/shared/assets/icons/email-1.svg";
import sendIcon from "@/shared/assets/icons/send-1.svg";
import "./SupportSection.scss";

export const SupportSection = () => {
    const handleSubmit = ( event: SubmitEvent<HTMLFormElement> ) => {
        event.preventDefault();
    };

    return (
        <section className="support" aria-labelledby="supportTitle">
            <div className="container support__container">
                <p className="support__label">Support</p>
                <h2 className="support__title" id="supportTitle">
                    Subscribe Newsletter &amp; get
                    <span className="support__title-accent">Bank News</span>
                </h2>

                <form className="support__form" onSubmit={ handleSubmit }>
                    <div className="support__input-wrapper">
                        <img
                            src={ mailIcon }
                            alt=""
                            aria-hidden="true"
                            className="support__mail-icon"
                        />

                        <input
                            type="email"
                            className="support__input"
                            placeholder="Your email"
                            aria-label="Your email"
                            required
                        />
                    </div>

                    <button type="submit" className="support__button">
                        <img
                            src={ sendIcon }
                            alt=""
                            aria-hidden="true"
                            className="support__send-icon"
                        />
                        <span>Subscribe</span>
                    </button>
                </form>
            </div>
        </section>
    );
};
