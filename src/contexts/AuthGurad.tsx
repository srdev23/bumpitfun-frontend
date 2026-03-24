import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, ReactNode, useState } from "react";
import verifyToken from "./verifyToken";
import useAuth from "../hooks/useAuth";
import instance from "../utils/axios";

interface AuthGuardProps {
    children: ReactNode;
}

const AuthGuard: React.FC<AuthGuardProps> = ({ children }) => {
    const { logout } = useAuth();
    const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null); // Use state to track login status
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const token = window.localStorage.getItem('token');

        const checkAuth = async () => {
            const valid = await verifyToken(token || '');
            setIsLoggedIn(valid);

            if (valid === false) {
                // If not logged in and valid is explicitly false
                try {
                    const response = await instance.post('/auth/verifyToken', { token });
                    if (response.status !== 201) {
                        localStorage.clear(); // Clear local storage only if not a 201 status
                        logout(); // Call logout function
                        navigate("/signin", { replace: true });
                    }
                } catch (error) {

                }
            }
        };

        checkAuth();
    }, []);

    useEffect(() => {
        if (isLoggedIn === false) {
            navigate("/signin", { replace: true });
        }
    }, [isLoggedIn, navigate, logout, location]);

    // Show a loading state while checking authentication
    if (isLoggedIn === null) {
        return <div className="w-full h-[100vh] bg-[#212121] flex justify-center items-center"><div className="loader">
            <div className="leaf"></div>
            <div className="leaf"></div>
            <div className="leaf"></div>
        </div></div>; // Or a spinner/loader
    }

    return <>{children}</>; // Render children if authenticated
};

export default AuthGuard;