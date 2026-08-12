// "use client";

// import React, { useState } from "react";
// import { useForm } from "react-hook-form";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { login } from "@/app/api/auth/user";
// import { Eye, EyeOff, Loader2 } from "lucide-react";
// import { toast } from "sonner";

// // Zod Schema
// const loginSchema = z.object({
//     email: z.string().email("Enter a valid email"),
//     password: z.string().min(6, "Password must be at least 6 characters"),
// });

// type LoginFormData = z.infer<typeof loginSchema>;

// const Page = () => {
//     const [showPassword, setShowPassword] = useState(false)
//     const {
//         register,
//         handleSubmit,
//         formState: { errors, isSubmitting },
//     } = useForm<LoginFormData>({
//         resolver: zodResolver(loginSchema),
//     });

//     const onSubmit = async (data: LoginFormData) => {
//         try {
//             const result = await login(data);
//             if (result?.success) {
//                 toast.success(result.message);
//                 localStorage.setItem(
//                     "user",
//                     JSON.stringify({
//                         token: result.data.token,
//                         id: result.data.employee.id,
//                         name: `${result.data.employee.firstName} ${result.data.employee.lastName}`,
//                         email: result.data.employee.email,
//                         designation: result.data.employee.designation,
//                     })
//                 );
//                 setTimeout(() => {
//                     window.location.href = "/pages/Dashboard";
//                 }, 800);
//             } else {
//                 toast.error(result?.message)
//             }

//         } catch (error: any) {
//             toast.success(error.message)
//             console.log("Error:", error.status, error.message, error.data);
//         }
//     };

//     return (
//         <div className="min-h-screen flex items-center justify-center px-4">
//             <div className="w-full max-w-xl">

//                 {/* Card */}
//                 <div className="bg-white shadow-2xl rounded-2xl p-8 border border-gray-100">

//                     {/* Header */}
//                     <div className="text-center mb-8">
//                         <h1 className="text-3xl font-bold text-gray-900">Welcome Back</h1>
//                         <p className="text-gray-500 mt-2 text-sm">
//                             Login to continue to your dashboard
//                         </p>
//                     </div>

//                     <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

//                         {/* Email */}
//                         <div>
//                             <label className="block text-sm font-medium text-gray-700 mb-2">
//                                 Email
//                             </label>
//                             <input
//                                 type="email"
//                                 placeholder="you@example.com"
//                                 {...register("email")}
//                                 className="w-full px-4 py-3 rounded-lg border border-gray-300 
//                 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
//                 outline-none transition"
//                             />
//                             {errors.email && (
//                                 <p className="text-red-500 text-sm mt-1">
//                                     {errors.email.message}
//                                 </p>
//                             )}
//                         </div>

//                         {/* Password */}
//                         <div>
//                             <label className="block text-sm font-medium text-gray-700 mb-2">
//                                 Password
//                             </label>

//                             <div className="relative">
//                                 <input
//                                     type={showPassword ? "text" : "password"}
//                                     placeholder="••••••••"
//                                     {...register("password")}
//                                     className="w-full px-4 py-3 pr-12 rounded-lg border border-gray-300
//     focus:ring-2 focus:ring-blue-500 focus:border-blue-500
//     outline-none transition"
//                                 />

//                                 <button
//                                     type="button"
//                                     onClick={() => setShowPassword(!showPassword)}
//                                     className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
//                                 >
//                                     {showPassword ? (
//                                         <EyeOff className="h-5 w-5" />
//                                     ) : (
//                                         <Eye className="h-5 w-5" />
//                                     )}
//                                 </button>
//                             </div>

//                             {errors.password && (
//                                 <p className="text-red-500 text-sm mt-1">
//                                     {errors.password.message}
//                                 </p>
//                             )}
//                         </div>

//                         {/* Button */}
//                         <button
//                             type="submit"
//                             disabled={isSubmitting}
//                             className="w-full flex items-center justify-center gap-2 
//               bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 
//               text-white py-3 rounded-lg transition font-medium"
//                         >
//                             {isSubmitting ? (
//                                 <>
//                                     <Loader2 className="h-5 w-5 animate-spin" />
//                                     Logging in...
//                                 </>
//                             ) : (
//                                 "Login"
//                             )}
//                         </button>
//                     </form>

//                     {/* Footer */}
//                     <p className="text-center text-xs text-gray-400 mt-6">
//                         Secure login powered by your system
//                     </p>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Page;

"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { login } from "@/app/api/auth/user";
import { Users, Eye, EyeOff, Loader2, AlertCircle, CalendarCheck, Clock, FileText } from "lucide-react";
import { toast } from "sonner";

const loginSchema = z.object({
    email: z.string().email("Enter a valid email"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

const EmployeeLoginPage = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [loginError, setLoginError] = useState<string | null>(null);
    const [demoSubmitting, setDemoSubmitting] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginFormData) => {
        setLoginError(null);
        try {
            const result = await login(data);
            if (result?.success) {
                toast.success(result.message);
                localStorage.setItem(
                    "user",
                    JSON.stringify({
                        token: result.data.token,
                        id: result.data.employee.id,
                        name: `${result.data.employee.firstName} ${result.data.employee.lastName}`,
                        email: result.data.employee.email,
                        designation: result.data.employee.designation,
                    })
                );
                window.location.href = "/pages/Dashboard";
            } else {
                const message = result?.message || "Invalid email or password";
                setLoginError(message);
                toast.error(message);
            }
        } catch (error: any) {
            const message = error?.message || "Something went wrong. Please try again.";
            setLoginError(message);
            toast.error(message);
        }
    };

    const handleDemoLogin = async () => {
        setLoginError(null);
        setDemoSubmitting(true);

        try {
            await onSubmit({
                email: "umar.shahid@example.com",
                password: "Umar@2026",
            });
        } finally {
            setDemoSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 flex flex-col lg:flex-row w-full h-full">

            {/* Info panel — hidden on small screens */}
            <div
                className="relative hidden lg:flex lg:w-1/2 flex-col justify-between px-14 py-12 overflow-hidden"
                style={{
                    background: "linear-gradient(160deg, #1447E6 0%, #1139bd 55%, #0c2a8f 100%)",
                }}
            >
                <div
                    className="absolute inset-0 opacity-[0.07] pointer-events-none"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
                        backgroundSize: "36px 36px",
                    }}
                />

                <div className="relative z-10">
                    <div className="flex items-center gap-3">
                        <div className="h-11 w-11 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center">
                            <Users className="h-5 w-5 text-white" />
                        </div>
                        <div>
                            <p className="text-white font-bold text-lg leading-tight">Employee Portal</p>
                            <p className="text-white/70 text-sm leading-tight">Human Resources</p>
                        </div>
                    </div>
                </div>

                <div className="relative z-10">
                    <span className="inline-block text-xs font-semibold tracking-wide text-white bg-white/15 border border-white/25 rounded-full px-3 py-1 mb-4">
                        EMPLOYEE ACCESS
                    </span>
                    <h1 className="text-4xl font-bold text-white leading-tight mb-3">
                        Everything about your workday,<br />in one place
                    </h1>
                    <p className="text-white/80 text-base max-w-md mb-8">
                        Mark attendance, request leave, and keep track of your schedule without chasing anyone down.
                    </p>

                    <div className="space-y-4">
                        <div className="flex items-center gap-3 text-white/90">
                            <div className="h-9 w-9 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0">
                                <Clock className="h-4 w-4" />
                            </div>
                            <span className="text-sm">Check in and check out in a tap</span>
                        </div>
                        <div className="flex items-center gap-3 text-white/90">
                            <div className="h-9 w-9 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0">
                                <CalendarCheck className="h-4 w-4" />
                            </div>
                            <span className="text-sm">Apply for leave and track approval status</span>
                        </div>
                        <div className="flex items-center gap-3 text-white/90">
                            <div className="h-9 w-9 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0">
                                <FileText className="h-4 w-4" />
                            </div>
                            <span className="text-sm">View your attendance history anytime</span>
                        </div>
                    </div>
                </div>

                <p className="relative z-10 text-xs text-white/50">
                    Need help signing in? Contact your HR administrator.
                </p>
            </div>

            {/* Compact header — mobile/tablet only */}
            <div
                className="lg:hidden px-6 py-5 flex items-center gap-3 flex-shrink-0"
                style={{ background: "linear-gradient(90deg, #1447E6 0%, #0c2a8f 100%)" }}
            >
                <div className="h-9 w-9 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0">
                    <Users className="h-4 w-4 text-white" />
                </div>
                <div>
                    <p className="text-white font-semibold text-sm leading-tight">Employee Portal</p>
                    <p className="text-white/70 text-xs leading-tight">Human Resources</p>
                </div>
            </div>

            {/* Form panel */}
            <div
                className="flex-1 flex items-center justify-center px-4 py-12 overflow-y-auto"
                style={{ background: "linear-gradient(135deg, #eef1ff 0%, #f7f8fc 60%, #ffffff 100%)" }}
            >
                <div className="w-full max-w-md">
                    <div className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.08)] rounded-2xl p-8 border border-gray-100">

                        <div className="mb-7">
                            <h2 className="text-2xl font-bold text-gray-900">Welcome back</h2>
                            <p className="text-gray-500 mt-2 text-sm">
                                Sign in with your work email to access your employee dashboard.
                            </p>
                        </div>

                        {loginError && (
                            <div className="mb-5 flex items-start gap-2 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                                <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                                <span>{loginError}</span>
                            </div>
                        )}

                        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                    Work email
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    autoComplete="email"
                                    autoFocus
                                    placeholder="you@company.com"
                                    aria-invalid={!!errors.email}
                                    {...register("email")}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50
                                    focus:ring-2 focus:ring-[#1447E6] focus:border-[#1447E6] focus:bg-white
                                    outline-none transition"
                                />
                                {errors.email && (
                                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                                )}
                            </div>

                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                                        Password
                                    </label>
                                    {/* <a href="/pages/ForgotPassword" className="text-sm text-[#1447E6] hover:text-[#0c2a8f]">
                                        Forgot password?
                                    </a> */}
                                </div>
                                <div className="relative">
                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        autoComplete="current-password"
                                        placeholder="••••••••"
                                        aria-invalid={!!errors.password}
                                        {...register("password")}
                                        className="w-full px-4 py-3 pr-12 rounded-lg border border-gray-300 bg-gray-50
                                        focus:ring-2 focus:ring-[#1447E6] focus:border-[#1447E6] focus:bg-white
                                        outline-none transition"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((prev) => !prev)}
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                                    >
                                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                    </button>
                                </div>
                                {errors.password && (
                                    <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
                                )}
                            </div>

                            <div className="flex items-center gap-2">
                                <input
                                    id="remember"
                                    type="checkbox"
                                    className="h-4 w-4 rounded border-gray-300 focus:ring-[#1447E6]"
                                    style={{ accentColor: "#1447E6" }}
                                />
                                <label htmlFor="remember" className="text-sm text-gray-600">
                                    Remember me
                                </label>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting || demoSubmitting}
                                className="w-full flex items-center justify-center gap-2
                                text-white py-3 rounded-lg transition font-medium shadow-sm disabled:opacity-60 cursor-pointer"
                                style={{
                                    background: "linear-gradient(90deg, #1447E6 0%, #0c2a8f 100%)",
                                }}
                                onMouseEnter={(e) => (e.currentTarget.style.filter = "brightness(0.92)")}
                                onMouseLeave={(e) => (e.currentTarget.style.filter = "brightness(1)")}
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="h-5 w-5 animate-spin" />
                                        Signing in...
                                    </>
                                ) : (
                                    "Sign in"
                                )}
                            </button>

                            <button
                                type="button"
                                disabled={isSubmitting || demoSubmitting}
                                onClick={handleDemoLogin}
                                className="w-full flex items-center justify-center gap-2 border border-transparent bg-gradient-to-r from-[#1447E6] via-[#0f3eb5] to-[#0c2a8f] text-white py-3 rounded-lg shadow-sm transition duration-200 ease-in-out hover:brightness-110 disabled:opacity-60 cursor-pointer"
                            >
                                {demoSubmitting ? (
                                    <>
                                        <Loader2 className="h-5 w-5 animate-spin" />
                                        Demo login...
                                    </>
                                ) : (
                                    "Demo Login"
                                )}
                            </button>
                        </form>

                        <p className="text-center text-xs text-gray-400 mt-6">
                            Trouble logging in? Reach out to your HR administrator.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmployeeLoginPage;