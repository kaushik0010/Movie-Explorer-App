'use client';

import { FieldErrors, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import axios, { AxiosError } from "axios";
import { loginSchema, registerSchema } from "@/schema/authSchema";

type Mode = "login" | "register";
type LoginInputs = z.infer<typeof loginSchema>;
type RegisterInputs = z.infer<typeof registerSchema>;
type FormInputs = LoginInputs | RegisterInputs;

export default function AuthForm({ mode }: { mode: Mode }) {
    const [serverError, setServerError] = useState("");
    const router = useRouter();

    const isLoginMode = mode === "login";
    const currentSchema = isLoginMode ? loginSchema : registerSchema;

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<FormInputs>({
        resolver: zodResolver(currentSchema),
        defaultValues: isLoginMode
            ? { email: "", password: "" }
            : { name: "", email: "", password: "" },
    });

    const onSubmit = async (data: FormInputs) => {
        setServerError("");

        if (isLoginMode) {
            const result = await signIn("credentials", {
                redirect: false,
                email: (data as LoginInputs).email,
                password: (data as LoginInputs).password,
            });

            if (result?.error) {
                setServerError(result.error);
            } else {
                router.push("/");
                router.refresh();
            }
        } else {
            try {
                await axios.post("/api/register", data);
                router.push("/login");
            } catch (err) {
                if (err instanceof AxiosError) {
                    setServerError(err.response?.data?.message || "Something went wrong.");
                } else {
                    setServerError("An error occurred. Please try again.");
                }
            }
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-4">
            <div className="w-full max-w-md p-8 space-y-6 bg-gray-800/80 backdrop-blur-sm rounded-xl border border-gray-700 shadow-xl">
                <div className="text-center">
                    <div className="flex justify-center mb-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-amber-400 to-rose-500 flex items-center justify-center text-2xl">
                            🎬
                        </div>
                    </div>
                    <h2 className="text-2xl font-bold text-white">
                        {isLoginMode ? "Welcome Back" : "Create an Account"}
                    </h2>
                    <p className="text-gray-400 mt-2">
                        {isLoginMode ? "Sign in to continue" : "Join Movie Explorer today"}
                    </p>
                </div>
                
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    {!isLoginMode && (
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                                Full Name
                            </label>
                            <input
                                id="name"
                                type="text"
                                {...register("name" as const)}
                                className="w-full px-4 py-3 text-white bg-gray-700/60 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                                placeholder="Enter your name"
                            />
                            {(errors as FieldErrors<RegisterInputs>).name && (
                                <p className="mt-2 text-sm text-rose-400">{(errors as FieldErrors<RegisterInputs>).name?.message}</p>
                            )}
                        </div>
                    )}
                    
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                            Email Address
                        </label>
                        <input
                            id="email"
                            type="email"
                            {...register("email")}
                            className="w-full px-4 py-3 text-white bg-gray-700/60 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                            placeholder="Enter your email"
                        />
                        {errors.email && (
                            <p className="mt-2 text-sm text-rose-400">{errors.email.message}</p>
                        )}
                    </div>
                    
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            {...register("password")}
                            className="w-full px-4 py-3 text-white bg-gray-700/60 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                            placeholder="Enter your password"
                        />
                        {errors.password && (
                            <p className="mt-2 text-sm text-rose-400">{errors.password.message}</p>
                        )}
                    </div>
                    
                    {serverError && (
                        <div className="p-3 bg-rose-900/30 border border-rose-700 rounded-lg">
                            <p className="text-sm text-rose-400 text-center">{serverError}</p>
                        </div>
                    )}
                    
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full px-4 py-3 font-semibold text-white bg-gradient-to-r from-amber-500 to-rose-500 rounded-lg hover:from-amber-600 hover:to-rose-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:-translate-y-0.5"
                    >
                        {isSubmitting ? (
                            <span className="flex items-center justify-center">
                                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Processing...
                            </span>
                        ) : isLoginMode ? "Sign In" : "Create Account"}
                    </button>
                </form>
                
                <p className="text-sm text-center text-gray-400">
                    {isLoginMode ? "Don't have an account? " : "Already have an account? "}
                    <Link
                        href={isLoginMode ? "/register" : "/login"}
                        className="font-medium text-amber-400 hover:text-amber-300 transition-colors"
                    >
                        {isLoginMode ? "Sign up" : "Sign in"}
                    </Link>
                </p>
            </div>
        </div>
    );
}