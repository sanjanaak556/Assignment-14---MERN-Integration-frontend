import React from "react";
import { useNavigate } from "react-router-dom";
import heroImg from "../assets/hero.jpg";

function Home() {
    const navigate = useNavigate();

    return (
        <div className="grid md:grid-cols-2 items-center min-h-[100vh] bg-gray-100 px-6 md:px-20">
            {/* Left side - text */}
            <div className="space-y-6 text-center md:text-left">
                <h1 className="text-4xl font-bold text-blue-700">
                    Welcome to digiSolutions
                </h1>
                <p className="text-gray-700 text-lg">
                    Your one-stop platform for all digital gadget services — from repairs
                    to management and customer support, all in one place.
                </p>
                <p className="text-gray-600">
                    Login or Register to explore your dashboard and manage your digital
                    world smarter!
                </p>

                {/* Buttons */}
                <div className="flex justify-center md:justify-start space-x-4 mt-4">
                    <button
                        onClick={() => navigate("/login")}
                        className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition cursor-pointer"
                    >
                        Login
                    </button>
                    <button
                        onClick={() => navigate("/register")}
                        className="bg-gray-200 text-blue-600 px-5 py-2 rounded-lg hover:bg-gray-300 transition cursor-pointer"
                    >
                        Register
                    </button>
                </div>
            </div>

            {/* Right side - image */}
            <div className="flex justify-center mt-6 md:mt-0">
                <img
                    src={heroImg}
                    alt="Digital Solutions"
                    className="max-w-full h-auto rounded-xl shadow-lg"
                />
            </div>
        </div>
    );
}

export default Home;

