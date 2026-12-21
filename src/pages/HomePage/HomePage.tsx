import { HeroSection } from "@/modules/home/sections/HeroSection.tsx";
import { FeaturesSection } from "@/modules/home/sections/FeaturesSection.tsx";
import { CurrencySection } from "@/modules/home/sections/CurrencySection.tsx";
import { MapSection } from "@/modules/home/sections/MapSection.tsx";
import { SupportSection } from "@/modules/home/sections/SupportSection.tsx";

export default function HomePage() {
    return (
        <>
            <HeroSection />
            <FeaturesSection />
            <CurrencySection />
            <MapSection />
            <SupportSection />
        </>
    );
}