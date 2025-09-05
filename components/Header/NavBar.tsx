"use client"

import Link from "next/link";
import React, { useEffect, useState } from "react";

const navItems = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Umrah Packages", href: "/umrah" },
    { name: "Hajj Packages", href: "/hajj" },
    { name: "Tour Packages", href: "/tours" },
    { name: "Visa Service", href: "/visa" },
    { name: "Blog", href: "/blog" },
    { name: "Contact Us", href: "/contact" },
];

const NavBar: React.FC = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            const y = window.scrollY || window.pageYOffset;
            setScrolled(y > 60);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            className={`sticky top-0 z-50 transition-all duration-300 ease-[cubic-bezier(.2,.9,.2,1)] ${
                scrolled ? "backdrop-blur-md text-slate-600 bg-white/40 shadow-md" : "backdrop-blur-sm bg-white/20"
            }`}
            aria-label="Main Navigation"
        >
            <div
                className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 transition-all duration-300 ${
                    scrolled ? "py-2" : "py-4"
                }`}
            >
                <div className="flex items-center justify-between gap-4">
                    {/* Brand / Logo */}
                    <a
                        href="/"
                        className="flex items-center gap-3 text-slate-900 no-underline"
                        aria-label="Seasons Travels - Home"
                    >
                        <div
                            className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-tr from-rose-400 to-blue-500 text-black transition-all duration-300 ${
                                scrolled ? "h-8 w-8" : "h-10 w-10"
                            }`}
                        >
                            {/* Simple logo mark */}
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                className="h-5 w-5"
                                fill="currentColor"
                                aria-hidden="true"
                            >
                                <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 14.5V19h-2v-2.5A4.5 4.5 0 117 9h2a2.5 2.5 0 105 0h2a4.5 4.5 0 01-3 7.5z" />
                            </svg>
                        </div>

                        <div className="flex flex-col leading-tight">
                            <span
                                className={`font-semibold text-slate-900 transition-all duration-300 ${
                                    scrolled ? "text-sm" : "text-sm"
                                }`}
                            >
                                Seasons Travels
                            </span>
                            <span className={`text-slate-700/80 -mt-0.5 text-[10px] ${scrolled ? "hidden" : "opacity-80"} transition-opacity duration-300`}>
                                Explore with comfort
                            </span>
                        </div>
                    </a>

                    {/* Desktop nav */}
                    <nav className="hidden md:flex text-slate-600  md:items-center md:gap-6">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="relative group no-underline rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-600  visited:text-slate-600 active:text-slate-600 focus:text-slate-600 transition-colors"
                            >
                                {item.name}
                                <span className="absolute bg-slate-600 left-0 -bottom-1 h-0.5 w-0 rounded transition-all duration-200 group-hover:w-full group-[text-red-600]" />
                            </Link>
                        ))}
                    </nav>

                    {/* Actions & Mobile Toggle */}
                    <div className="flex items-center gap-3">
                        <a
                            href="/"
                            className="hidden md:inline-block hover:underline rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 transition-colors"
                        >
                            Started
                        </a>

                        <button
                            aria-label={mobileOpen ? "Close menu" : "Open menu"}
                            aria-expanded={mobileOpen}
                            onClick={() => setMobileOpen((s) => !s)}
                            className="inline-flex items-center justify-center rounded-md p-2 text-slate-900 hover:bg-slate-100/40 md:hidden focus:outline-none focus:ring-2 focus:ring-fuchsia-400 transition"
                        >
                            {mobileOpen ? (
                                /* Close Icon */
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                /* Hamburger Icon */
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile menu (collapsible) */}
                <div
                    className={`md:hidden overflow-hidden transition-[max-height,opacity,transform] duration-300 ease-[cubic-bezier(.2,.9,.2,1)] ${
                        mobileOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
                    }`}
                >
                    <div className="mt-3 flex flex-col gap-1 rounded-xl bg-white/30 p-3 backdrop-blur-md">
                        {navItems.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className="block rounded-md px-3 py-2 text-base font-medium text-slate-900 hover:bg-white/40 transition"
                            >
                                {item.name}
                            </a>
                        ))}
                        <a
                            href="/contact"
                            onClick={() => setMobileOpen(false)}
                            className="mt-2 inline-block rounded-md bg-fuchsia-600 px-4 py-2 text-center text-sm font-medium text-white hover:bg-fuchsia-700 transition"
                        >
                            Contact Us
                        </a>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default NavBar;