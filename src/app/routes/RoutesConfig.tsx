import { createHashRouter } from "react-router-dom";
import { ROUTES } from "./RoutesConst.ts";

import MainLayout from "@/layouts/MainLayout.tsx";
import HomePage from "@/pages/HomePage/HomePage.tsx";

const routesConfig = [
    {
        element: <MainLayout />,
        children: [
            {
                path: ROUTES.HOME,
                element: <HomePage />,
            },
        ],
    },
];

export const router = createHashRouter( routesConfig );
