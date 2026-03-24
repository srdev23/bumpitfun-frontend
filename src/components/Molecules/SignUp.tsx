import React from "react";
import { useNavigate } from "react-router";
import useAuth from "../../hooks/useAuth";
import ValidateError from "./error";

const SignUp = () => {
    const { register } = useAuth();

    const navigate = useNavigate();

    const [userData, setUserData] = React.useState({
        username: "",
        email: "",
        password: ""
    });

    const [isValid, setIsValid] = React.useState<boolean>(false);
    const [loading, setLoading] = React.useState(false);

    const [passwordError, setPasswordError] = React.useState<string | null>(null);
    const [usernameError, setUsernameError] = React.useState<string | null>(null);
    const [emailError, setEmailError] = React.useState<string | null>(null);

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const password = e.target.value;
        setUserData({ ...userData, password });

        if (password.length < 8) {
            setPasswordError("Password must be at least 8 characters long.");
            setIsValid(false);
        } else {
            setPasswordError(null);
            setIsValid(true);
        }
    };

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const email = e.target.value;
        setUserData({ ...userData, email });

        const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
        if (!emailRegex.test(email)) {
            setEmailError("Invalid email address.");
            setIsValid(false);
        } else {
            setEmailError(null);
            setIsValid(true);
        }
    };

    const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const username = e.target.value;
        setUserData({ ...userData, username });

        if (username.trim() === '') {
            setUsernameError("Username is required.");
            setIsValid(false);
        } else {
            setUsernameError(null);
            setIsValid(true);
        }
    };

    const handleSignUp = async () => {
        if (isValid) {
            setLoading(true);
            await register(userData.email, userData.password, userData.username);
            setLoading(false);
        } else {

        }
    }

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            handleSignUp();
        }
    }

    return (
        <div className="h-screen bg-primary text-textColor">
            <div className="flex min-h-full flex-1 flex-col justify-center py-12 sm:px-6 lg:px-8">
                <div className="sm:mx-auto sm:w-full sm:max-w-md">
                    <img
                        alt="Your Company"
                        src="https://tailwindui.com/img/logos/mark.svg?color=indigo&shade=600"
                        className="mx-auto h-10 w-auto"
                    />
                    <h2 className="mt-6 text-center text-2xl font-bold leading-9 tracking-tight">
                        Sign up your account
                    </h2>
                </div>

                <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-[480px]">
                    <div className="bg-secondary border border-border px-6 py-12 shadow sm:rounded-lg sm:px-12">
                        <div className="space-y-6">
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium leading-6">
                                    Username
                                </label>
                                <div className="mt-2">
                                    <input
                                        id="username"
                                        name="username"
                                        type="text"
                                        placeholder="username"
                                        required
                                        autoComplete="email"
                                        onChange={handleUsernameChange}
                                        className="bg-input border border-border block w-full rounded-md p-1.5  shadow-sm placeholder:text-gray-400 sm:text-sm sm:leading-6"
                                    />
                                    {usernameError && <ValidateError error={usernameError}></ValidateError>}
                                </div>
                            </div>


                            <div>
                                <label htmlFor="email" className="block text-sm font-medium leading-6 ">
                                    Email address
                                </label>
                                <div className="mt-2">
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        placeholder="you@example.com"
                                        required
                                        autoComplete="email"
                                        onChange={handleEmailChange}
                                        className="bg-input border border-border block w-full rounded-md p-1.5 shadow-sm placeholder:text-gray-400 sm:text-sm sm:leading-6"
                                    />
                                    {emailError && <ValidateError error={emailError}></ValidateError>}
                                </div>
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-sm font-medium leading-6 ">
                                    Password
                                </label>
                                <div className="mt-2">
                                    <input
                                        id="password"
                                        name="password"
                                        type="password"
                                        placeholder="password"
                                        required
                                        autoComplete="current-password"
                                        onChange={handlePasswordChange}
                                        onKeyDown={handleKeyDown}
                                        className="bg-input border border-border block w-full rounded-md p-1.5  shadow-sm placeholder:text-gray-400 sm:text-sm sm:leading-6"
                                    />
                                    {passwordError && <ValidateError error={passwordError}></ValidateError>}
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center">

                                </div>
                            </div>

                            <div>
                                <button
                                    className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                                    onClick={handleSignUp}
                                >
                                    {loading ? (
                                        <div role="status">
                                            <svg aria-hidden="true" className="inline w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-[#4F46E5]" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
                                                <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
                                            </svg>
                                        </div>
                                    ) : (
                                        <p className='text-lg'>Sign Up</p>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>

                    <p className="mt-10 text-center text-sm text-gray-500">
                        I have already an account?{' '}
                        <a onClick={() => navigate('/signin')} className="font-semibold leading-6 text-indigo-600 hover:text-indigo-500 cursor-pointer">
                            Sign In
                        </a>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default SignUp;