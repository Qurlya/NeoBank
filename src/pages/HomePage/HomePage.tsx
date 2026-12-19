import {HeroSection} from "@/modules/home/sections/HeroSection.tsx";
import {FeaturesSection} from "@/modules/home/sections/FeaturesSection.tsx";
import {CurrencySection} from "@/modules/home/sections/CurrencySection.tsx";

export default function HomePage() {
    return (
        <>
            <HeroSection />
            <FeaturesSection />
            <CurrencySection />
        </>
    )
}