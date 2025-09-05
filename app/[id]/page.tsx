import React from "react";
import { notFound } from "next/navigation";
import hajjPackages from "../../data/hajjpackages"; // from app/hajj/[id] -> ../../data

type HajjPackage = {
    id: string | number;
    title?: string;
    price?: string;
    duration?: string;
    description?: string;
    images?: string[];
    [key: string]: any;
};

export default function Page({ params }: { params: { id: string } }) {
    const packages = hajjPackages as HajjPackage[];
    const pkg = packages.find((p) => String(p.id) === params.id);

    if (!pkg) return notFound();

    return (
        <main style={{ maxWidth: 900, margin: "2rem auto", padding: "0 1rem" }}>
            <h1 style={{ marginBottom: 8 }}>{pkg.title ?? "Untitled package"}</h1>
            {pkg.price && (
                <p style={{ margin: "4px 0" }}>
                    <strong>Price:</strong> {pkg.price}
                </p>
            )}
            {pkg.duration && (
                <p style={{ margin: "4px 0" }}>
                    <strong>Duration:</strong> {pkg.duration}
                </p>
            )}
            {pkg.description && (
                <section style={{ marginTop: 12, lineHeight: 1.6 }}>
                    {pkg.description}
                </section>
            )}

            {pkg.images && pkg.images.length > 0 && (
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
                        gap: 12,
                        marginTop: 16,
                    }}
                >
                    {pkg.images.map((src, i) => (
                        <img
                            key={i}
                            src={src}
                            alt={`${pkg.title ?? "package"} ${i + 1}`}
                            style={{ width: "100%", height: 140, objectFit: "cover", borderRadius: 6 }}
                        />
                    ))}
                </div>
            )}
        </main>
    );
}