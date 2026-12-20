import { Outlet } from "react-router-dom";
import { Header } from "@/layouts/Header/Header.tsx";
import { Footer } from "@/layouts/Footer/Footer.tsx";


export default function MainLayout() {
    return (
        <>
            <Header />
            <main className="main">
                <Outlet />
            </main>
            <Footer />
        </>
    );
}
