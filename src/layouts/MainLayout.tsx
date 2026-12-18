import {Outlet} from "react-router-dom";
import {Header} from "@/layouts/Header/Header.tsx";


export default function MainLayout() {
    return (
        <>
            <Header/>
            <main className="main">
                <Outlet/>
            </main>
        </>
    );
}
