"use client"

import React from 'react'
import { useState, useEffect } from 'react'
import Link from 'next/link'

const page = () => {

    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("")
    const [data, setData] = useState({});

    const formSubmission = async (e) =>{
        e.preventDefault(); 
        await fetch("http://localhost:5000/api/auth/sign-up", {
            method : "POST",
            credentials: "include",
            headers : {
                "Content-Type" : "application/json"

            },
            body : JSON.stringify({ name,  email,  password })
        }).then( async (response) =>{
            const jsonData = await response.json();
            setData(jsonData);
            console.log(jsonData);
        })
    }
    
    return <>    <div className="signup-page">
        <div className="signup-container">

            <div className="signup-logo">✦</div>
           
            <h1>Create Account</h1>
            <p className="signup-subtitle">
                Join us today and get started!
            </p>
            <form className="signup-form" onSubmit={formSubmission}>

                <div className="signup-input-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="John Doe"
                        onChange={(e) => { setName(e.target.value);  }}
                        required
                    />
                </div>

                <div className="signup-input-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="john@example.com"
                        onChange={(e) => { setEmail(e.target.value); }}
                        required
                    />
                </div>

                <div className="signup-input-group">
                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        placeholder="Create a password"
                        onChange={(e) => { setPassword(e.target.value);  }}
                        minLength={8}
                        required
                    />
                </div>

                <div className="signup-input-group">
                    <label htmlFor="confirmPassword">
                        Confirm Password
                    </label>
                    <input
                        type="password"
                        id="confirmPassword"
                        name="confirmPassword"
                        placeholder="Confirm your password"
                        required
                    />
                </div>

                <button type="submit" className="signup-btn">
                    Create Account →
                </button>

            </form>

               {data.message && (
                <p>{data.message}</p>
               )}

            <p className="signup-login">
                Already have an account?{" "}
                <Link href="/sign-in">Log In</Link>
            </p>
            

        </div>
    </div>

    </>

}

export default page