import { Navigate } from 'react-router-dom';
import App from "../pages/app";
import AuthGuard from "../contexts/AuthGurad";
import Token from "../pages/token"
import Tools from "../pages/tools";
// import Verify from "../pages/verify";
// import VerifySucceed from "../pages/verify_succeed";
import TokenInfo from "../pages/tokenInfo";
import PageLayout from "../components/layouts/PageLayout";
import SignUp from "../components/Molecules/SignUp";

const MainRoutes = {
    path: "/",
    children: [
        {
            path: "/",
            element: <Navigate to="/token" />
        },
        {
            path: "/signin",
            element: <App />
        },
        {
            path: "/signup",
            element: <SignUp />
        },
        // {
        //     path: "/verify",
        //     element: (
        //         // <AuthGuard>
        //         <Verify />
        //         // </AuthGuard>
        //     ),

        // },
        // {
        //     path: "/verify_success",
        //     element: (
        //         // <AuthGuard>
        //         <VerifySucceed />
        //         // </AuthGuard>
        //     ),

        // },
        {
            path: "/token",
            element: (
                <AuthGuard>
                    <PageLayout/>
                </AuthGuard>
            ),
            children: [
                {
                    path: "",
                    element: <Token/>
                },
                {
                    path: ":ca", // This will match /token/info/:ca
                    element: <TokenInfo />
                },
                {
                    path: "tools", // This will match /token/info/:ca
                    element: <Tools />
                },
            ]
        },
    ],
}

export default MainRoutes;