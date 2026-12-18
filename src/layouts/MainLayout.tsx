import {Outlet} from "react-router-dom";
import "@/assets/scss/index.scss";


export default function MainLayout() {
    return (
        <div>
            <main>
                <Outlet/>
            </main>
        </div>
    );
}
