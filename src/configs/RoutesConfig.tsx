import { createHashRouter } from "react-router-dom";
import { ROUTES } from "./RoutesConst";

import MainLayout from "@/layouts/MainLayout";
import HomePage from "@/pages/HomePage/HomePage.tsx";

export const routesConfig = [
    {
        element: <MainLayout />,
        children: [
            {
                path: ROUTES.MAIN,
                element: <HomePage />,
            },
        ],
    },
];

export const router = createHashRouter(routesConfig);
