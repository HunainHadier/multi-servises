
import LoginMinimal from "../pages/login";
import { createBrowserRouter, Navigate } from "react-router-dom";
import RootLayout from "../layout/root";
import LayoutAuth from "../layout/layoutAuth";
import PaymentList from "../pages/categories-list";
import ServicesList from "../pages/services-list";
import AddServices from "../pages/services-create";
import OtpMinimal from "../pages/otp-minimal";
import Home from "../pages/home";
import ProtectedRoute from "../components/authentication/ProtectedRoute";
import FallbackRoute from "../components/authentication/FallbackRoute";
import LoginRoute from "../components/authentication/LoginRoute";
import CustomersList from "../pages/customers-list";
import PaymentCreate from "../pages/categories-create";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        children: [
            {

                path: "/",

                element: (
                    <ProtectedRoute>
                        <Home />
                    </ProtectedRoute>
                )
            },
            {
                path: "/users/owners",
                element: (
                    <ProtectedRoute>
                        <CustomersList />
                    </ProtectedRoute>
                )
            },
            {
                path: "*",
                element: <FallbackRoute />,
            },
            {
                path: "/marketplace/addcategories",
                element: <PaymentCreate />
            },
            {
                path: "/marketplace/addservices",
                element: <AddServices />
            },
            {
                path: "/marketplace/categorieslist",
                element: <PaymentList />
            },
            {
                path: "/marketplace/serviceslist",
                element: <ServicesList />
            },
        ]
    },

    {
        path: "/",
        element: <LayoutAuth />,
        children: [

            {
                path: "/login",
                element: (
                    <LoginRoute>
                        <LoginMinimal />
                    </LoginRoute>
                ),
            },
            {
                path: "*",
                element: <FallbackRoute />,
            },
            {
                path: "/verify",
                element: <OtpMinimal />
            },

        ]
    }


])