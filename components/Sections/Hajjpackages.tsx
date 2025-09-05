"use client"

import React, { useRef, useEffect, useState } from "react";
import { useRouter } from "next/navigation"; // <-- use this for App Router
import hajjData from "@/data/hajjpackages"

type HajjPackage = { id: string; title: string; image: string; priceBDT: number; duration?: string; short?: string; };

const formatBDT = (n: number) => n.toLocaleString("en-BD", { maximumFractionDigits: 0 });
const convertBDTtoUSD = (bdt: number) => { const rate = 0.012; return (bdt * rate).toFixed(2); };

export default function HajjPackages(): JSX.Element {
    const packages: HajjPackage[] = Array.isArray(hajjData) ? hajjData : Array.isArray((hajjData as any).default) ? (hajjData as any).default : [];
    const router = useRouter(); // <-- router instance
    const containerRef = useRef<HTMLDivElement | null>(null);
    const [visible, setVisible] = useState<Record<string, boolean>>({});
    const [isBangladesh, setIsBangladesh] = useState<boolean>(true);

    useEffect(() => {
        if (typeof navigator !== "undefined") {
            const lang = navigator.language || (navigator.languages && navigator.languages[0]) || "";
            setIsBangladesh(/bn|bd/i.test(lang));
        }
    }, []);

    useEffect(() => {
        if (!containerRef.current) return;
        const cards = Array.from(containerRef.current.querySelectorAll<HTMLElement>("[data-anim]"));
        const obs = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                const id = entry.target.getAttribute("data-id") || "";
                if (entry.isIntersecting) {
                    setVisible((v) => ({ ...v, [id]: true }));
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });
        cards.forEach((c) => obs.observe(c));
        return () => obs.disconnect();
    }, []);

    if (!Array.isArray(packages) || packages.length === 0) {
        return (
            <section className="py-12">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center text-slate-500">No packages available right now.</div>
                </div>
            </section>
        );
    }

    return (
        <section className="py-12 bg-white dark:bg-slate-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <header className="mb-8 text-center">
                    <h2 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100">Hajj Packages From Bangladesh</h2>
                    <p className="mt-3 text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">Are you planning to embark on the sacred journey of Hajj from Bangladesh? Our comprehensive Hajj package provides expert guidance, comfortable accommodations, and seamless transport. Explore top and cheap packages curated for you.</p>
                </header>

                <div ref={containerRef} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {packages.map((pkg) => {
                        const isVisible = !!visible[pkg.id];
                        return (
                            <article key={pkg.id} data-anim data-id={pkg.id} className={`relative rounded-xl overflow-hidden border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-800 shadow-sm transform transition-all duration-700 will-change-transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} hover:scale-[1.02]`}>
                                <div className="h-44 sm:h-52 w-full overflow-hidden">
                                    <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" loading="lazy" />
                                </div>

                                <div className="p-5">
                                    <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{pkg.title}</h3>
                                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">{pkg.short}</p>

                                    <div className="mt-4 flex items-center justify-between">
                                        <div>
                                            <div className="text-sm text-slate-500 dark:text-slate-300">Duration</div>
                                            <div className="text-base font-medium text-slate-900 dark:text-slate-50">{pkg.duration || "TBA"}</div>
                                        </div>

                                        <div className="text-right">
                                            {isBangladesh ? (
                                                <>
                                                    <div className="text-sm text-slate-500 dark:text-slate-300">Price / person</div>
                                                    <div className="text-xl font-bold text-rose-600">{formatBDT(pkg.priceBDT)} BDT</div>
                                                </>
                                            ) : (
                                                <>
                                                    <div className="text-sm text-slate-500 dark:text-slate-300">Approx. price</div>
                                                    <div className="text-xl font-bold text-rose-600">${convertBDTtoUSD(pkg.priceBDT)}</div>
                                                    <div className="text-xs text-slate-400">(~{formatBDT(pkg.priceBDT)} BDT)</div>
                                                </>
                                            )}
                                        </div>
                                    </div>

                                    <div className="mt-5 flex items-center justify-between">
                                        <button
                                            onClick={() => router.push(`/${encodeURIComponent(String(pkg.id))}`)}
                                            aria-label={`Explore ${pkg.title}`}
                                            className="inline-flex items-center  px-4 py-2 bg-rose-600 text-white rounded-md text-sm font-medium shadow hover:bg-rose-700 transition"
                                        >
                                            Explore
                                        </button>

                                        <span className="text-xs text-slate-400">ID: {pkg.id}</span>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>

                <footer className="mt-10 text-center text-sm text-slate-500 dark:text-slate-400">Prices shown are per person. For exact quotes, visa, and flight options, visit the package detail page or contact our support.</footer>
            </div>
        </section>
    );
}
