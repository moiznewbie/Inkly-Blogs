"use client"
import React from 'react'
import { useState } from 'react'

import Link from 'next/link'

const page = () => {
    const [email, setEmail] =useState("");
    const [password, setPassword] = useState("");
    const [login, setLogin] = useState({})
    const triggerSignIn = async (e) =>{
        e.preventDefault();
        await fetch("http://localhost:5000/api/auth/sign-in", {
            method : "POST",
            credentials: "include",
             headers : {
                "Content-Type" : "application/json"
            },
            body : JSON.stringify( {email : email, password : password })
        }).then(async(response) =>{
        const data = await response.json();
        setLogin(data);
    })
    }
  return <>
  <div className="signin-page">
            <div className="signin-container">

                <div className="signin-logo">✦</div>

                <h1>Welcome Back!</h1>
                <p className="signin-subtitle">
                    Sign in to continue to your account.
                </p>

                <form className="signin-form" onSubmit={triggerSignIn}>

                    <div className="signin-input-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="john@example.com"
                            onChange={(e)=>{setEmail(e.target.value)}}
                            required
                        />
                    </div>

                    <div className="signin-input-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Enter your password"
                            onChange={(e)=>{setPassword(e.target.value)}}
                            required
                        />
                    </div>

                    <div className="signin-options">
                        <label className="remember-me">
                            <input type="checkbox" name="remember" />
                            Remember me
                        </label>

                        <a href="/forgot-password">
                            Forgot password?
                        </a>
                    </div>

                    <button type="submit" className="signin-btn">
                        Sign In →
                    </button>

                </form>

                {login.message && (
                    <p className="signin-signup">
                   {login.message}
                </p>
                )}
                <p className="signin-signup">
                    Don't have an account?{" "}
                    <Link href="/sign-up">Create Account</Link>
                </p>

            </div>
        </div>
  </>
}

export default page