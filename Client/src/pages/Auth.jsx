import React, { useState } from 'react'

const Auth = () => {

    const [isLogin, setIsLogin] = useState(true);

    return (
        <div className='min-h-screen flex items-center justify-center bg-slate-100 px-4 py-10'>
            <div className='w-full max-w-md bg-white rounded-2xl shadow-xl p-8'>
                <div className='text-center mb-8'>
                    <h1 className='text=3xl font-bold text-slate-800'>
                        {isLogin ? "Welcome Back" : "Create Account"}
                    </h1>
                    <p className='text-slate-500 mt-2'>
                        {isLogin
                            ? "Login to continue to Planova"
                            : "Create your account and start managing project"}
                    </p>
                </div>
                <form className='space-y-5'>
                    {/* Full name for Signup  */}
                    {!isLogin && (
                        <div>
                            <label className='block text-sm font-medium text-slate-700 mb-2'>
                                FullName
                            </label>
                            <input
                                type="text"
                                placeholder='Enter your full name'
                                className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                            />
                        </div>
                    )}

                    {/* Email */}
                    <div>
                        <label className='block text-sm font-medium text-slate-700 mb-2'>
                            Email Address
                        </label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className='block text-sm font-medium text-slate-700 mb-2'>
                            Password
                        </label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                        />
                    </div>

                    {/* Confirm Password for Singup */}
                    {!isLogin && (
                        <div>
                            <label className='block text-sm font-medium text-slate-700 mb-2'>
                                Confirm Password
                            </label>
                            <input
                                type="password"
                                placeholder='Confirm your password'
                                className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                            />
                        </div>
                    )}

                    {/* Forget Paasword */}
                    {isLogin && (
                        <div className='flex items-center justify-between text-sm'>
                            <label className='flex items-center gap-2 text-slate-600'>
                                <input
                                    type="checkbox"
                                    className='accent-indigo-600'
                                />
                                Remember me
                            </label>

                            <a
                                href="#"
                                className='text-indigo-600 hover:text-indigo-700 font-medium'
                            >
                                Forget Password?
                            </a>
                        </div>
                    )}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition duration-200"
                    >
                        {isLogin ? "Login" : "Create Account"}
                    </button>
                </form>

                {/* Switch between Login and signup page */}
                <div className='text-center mt-7'>
                    <p className='text-sm text-slate-600'>
                        {isLogin
                            ? "Don't have an account"
                            : "Already have an account"}
                        <button
                            type="button"
                            onClick={() => setIsLogin(!isLogin)}
                            className='ml-2 text-indigo-600 font-semibold hover:text-indigo-700'
                        >
                            {isLogin ? "Sign Up" : "Login"}
                        </button>

                    </p>
                </div>
            </div>
        </div>
    )
}

export default Auth