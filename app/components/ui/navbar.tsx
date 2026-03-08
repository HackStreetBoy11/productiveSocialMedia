"use client";

import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";

export default function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary px-3">
            <div className="container-fluid">

                {/* Brand - always visible on left */}
                <a className="navbar-brand" href="#">ProductiveSocial</a>

                {/* Toggler for mobile */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Everything inside collapse */}
                <div className="collapse navbar-collapse" id="navbarNav">

                    {/* Nav links - LEFT side */}
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <a className="nav-link active" href="#">Home</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Feed</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Goals</a>
                        </li>
                    </ul>

                    {/* Clerk buttons - RIGHT side (ms-auto pushes to right) */}
                    <div className="d-flex align-items-center gap-2 ms-auto">
                        <SignedOut>
                            <SignInButton mode="modal">
                                <button className="btn btn-outline-success btn-sm">Sign In</button>
                            </SignInButton>
                            <SignUpButton mode="modal">
                                <button className="btn btn-success btn-sm">Sign Up</button>
                            </SignUpButton>
                        </SignedOut>
                        <SignedIn>
                            <UserButton afterSignOutUrl="/" />
                        </SignedIn>
                    </div>

                </div>
            </div>
        </nav>
    );
}
