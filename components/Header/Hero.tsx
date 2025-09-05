"use client"
import React, { useEffect, useMemo, useState } from "react";

type Country = {
    name: string;
    code: string;
};

const TABS = ["Tour", "Visa", "Hotel", "Flight"] as const;
type Tab = typeof TABS[number];

const Hero: React.FC = () => {
    const [countries, setCountries] = useState<Country[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<Tab>("Tour");

    // Tour/Visa form state
    const [destination, setDestination] = useState<string>("");
    const [nationality, setNationality] = useState<string>("");

    // Hotel form state
    const [hotelCountry, setHotelCountry] = useState<string>("");
    const [hotelCity, setHotelCity] = useState<string>("");
    const [checkIn, setCheckIn] = useState<string>("");
    const [checkOut, setCheckOut] = useState<string>("");
    const [rooms, setRooms] = useState<number>(1);
    const [adults, setAdults] = useState<number>(2);
    const [children, setChildren] = useState<number>(0);
    const [infants, setInfants] = useState<number>(0);
    const [childAges, setChildAges] = useState<number[]>([]);
    const [infantAges, setInfantAges] = useState<number[]>([]);
    const [residence, setResidence] = useState<string>("");
    const [hotelContact, setHotelContact] = useState<string>("");
    const [hotelEmail, setHotelEmail] = useState<string>("");

    // Flight form state
    const [tripType, setTripType] = useState<"oneway" | "round" | "multi">(
        "oneway"
    );
    const [fromCountry, setFromCountry] = useState<string>("");
    const [toCountry, setToCountry] = useState<string>("");
    const [departing, setDeparting] = useState<string>("");
    const [returning, setReturning] = useState<string>("");
    const [flightClass, setFlightClass] = useState<string>("Economy");
    const [flightNationality, setFlightNationality] = useState<string>("");
    const [flightContact, setFlightContact] = useState<string>("");
    const [flightEmail, setFlightEmail] = useState<string>("");

    useEffect(() => {
        let mounted = true;
        setLoading(true);
        fetch("https://restcountries.com/v3.1/all?fields=name,cca2")
            .then((res) => res.json())
            .then((data) => {
                if (!mounted) return;
                const list: Country[] = data
                    .map((c: any) => ({
                        name: c?.name?.common ?? c?.name,
                        code: c?.cca2 ?? c?.ccn3 ?? c?.fifa ?? "",
                    }))
                    .filter(Boolean)
                    .sort((a: Country, b: Country) =>
                        a.name.localeCompare(b.name, undefined, { sensitivity: "base" })
                    );
                setCountries(list);
            })
            .catch(() => setCountries([]))
            .finally(() => setLoading(false));
        return () => {
            mounted = false;
        };
    }, []);

    // Keep child/infant age inputs in sync with counts
    useEffect(() => {
        setChildAges((prev) => {
            const next = [...prev];
            while (next.length < children) next.push(5);
            while (next.length > children) next.pop();
            return next;
        });
    }, [children]);

    useEffect(() => {
        setInfantAges((prev) => {
            const next = [...prev];
            while (next.length < infants) next.push(1);
            while (next.length > infants) next.pop();
            return next;
        });
    }, [infants]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simply log payload for demo purposes
        const payload = {
            activeTab,
            tour: { destination, nationality },
            hotel: {
                hotelCountry,
                hotelCity,
                checkIn,
                checkOut,
                rooms,
                adults,
                children,
                childAges,
                infants,
                infantAges,
                residence,
                hotelContact,
                hotelEmail,
            },
            flight: {
                tripType,
                fromCountry,
                toCountry,
                departing,
                returning,
                flightClass,
                flightNationality,
                flightContact,
                flightEmail,
            },
        };
        // eslint-disable-next-line no-console
        console.log("form payload:", payload);
        alert("Form data logged to console (demo).");
    };

    const countryOptions = useMemo(
        () =>
            countries.map((c) => (
                <option key={c.code + c.name} value={c.name}>
                    {c.name}
                </option>
            )),
        [countries]
    );

    return (
        <section className="w-full bg-gradient-to-r from-indigo-50 to-white py-12">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
                {/* Left - Hero Text */}
                <div className="space-y-6">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
                        Best Visa, Travel & Umrah Hajj Agency in Bangladesh.
                    </h1>
                    <p className="text-gray-600 max-w-2xl">
                        Smooth visa processing, curated tours, flights and hotels — trusted,
                        affordable and efficient service for pilgrims and travelers.
                    </p>
                    <div className="flex items-center gap-4">
                        <button className="bg-indigo-600 text-white px-5 py-3 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition cursor-pointer">
                            Book Now
                        </button>
                        <button className="border border-indigo-200 text-indigo-700 px-4 py-3 rounded-lg hover:bg-indigo-50 transition cursor-pointer">
                            Learn More
                        </button>
                    </div>
                    <div className="mt-6">
                        <div className="flex gap-3 text-sm text-gray-500">
                            <span className="inline-flex items-center gap-2 bg-white px-3 py-2 rounded-lg shadow-sm">
                                <strong className="text-gray-900">24/7</strong> Support
                            </span>
                            <span className="inline-flex items-center gap-2 bg-white px-3 py-2 rounded-lg shadow-sm animate-pulse">
                                Secure Payment
                            </span>
                            <span className="inline-flex items-center gap-2 bg-white px-3 py-2 rounded-lg shadow-sm">
                                Best Price Guarantee
                            </span>
                        </div>
                    </div>
                </div>

                {/* Right - Tabs and Forms */}
                <div className="bg-white w-full mx-auto center shadow-lg rounded-2xl p-6 lg:p-8 transform hover:translate-y-0 transition-all">
                    <div>
                        <div className="flex justify-center   gap-1  bg-gray-100 p-1 rounded-xl mb-5">
                            {TABS.map((tab) => {
                                const active = tab === activeTab;
                                return (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`relative  px-4 py-2 rounded-lg text-sm cursor-pointer font-medium transition ${
                                            active
                                                ? "bg-indigo-600 text-white shadow-md"
                                                : "text-gray-600 border hover:bg-white/60"
                                        }`}
                                        aria-selected={active}
                                    >
                                        {tab}
                                        {active && (
                                            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4 hero-form">
                            {loading ? (
                                <div className="p-6 text-center cursor-pointer text-sm text-gray-500">
                                    Loading countries...
                                </div>
                            ) : (
                                <>
                                    {activeTab === "Tour" || activeTab === "Visa" ? (
                                        <div className="space-y-3 cursor-pointer animate-fade-in">
                                            <label className="block">
                                                <span className="text-sm text-gray-600">Where do you want to go?</span>
                                                <select
                                                    required
                                                    value={destination}
                                                    onChange={(e) => setDestination(e.target.value)}
                                                    className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-indigo-400 cursor-pointer focus:border-indigo-400"
                                                >
                                                    <option value="">Select destination country</option>
                                                    {countryOptions}
                                                </select>
                                            </label>

                                            <label className="block">
                                                <span className="text-sm text-gray-600 cursor-pointer">Your Nationality</span>
                                                <select
                                                    required
                                                    value={nationality}
                                                    onChange={(e) => setNationality(e.target.value)}
                                                    className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-indigo-400 focus:border-indigo-400 cursor-pointer"
                                                >
                                                    <option value="">Select nationality</option>
                                                    {countryOptions}
                                                </select>
                                            </label>

                                            <div className="flex gap-2">
                                                <button
                                                    type="submit"
                                                    className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition cursor-pointer transform hover:-translate-y-0.5 shadow-sm"
                                                >
                                                    Search
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setDestination("");
                                                        setNationality("");
                                                    }}
                                                    className="flex-1 cursor-pointer border border-gray-200 py-2 rounded-lg hover:bg-gray-50 transition"
                                                >
                                                    Reset
                                                </button>
                                            </div>
                                        </div>
                                    ) : null}

                                    {activeTab === "Hotel" ? (
                                        <div className="space-y-3 animate-fade-in">
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                <label>
                                                    <span className="text-sm text-gray-600">City</span>
                                                    <input
                                                        value={hotelCity}
                                                        onChange={(e) => setHotelCity(e.target.value)}
                                                        placeholder="e.g., Dhaka"
                                                        className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-indigo-400 focus:border-indigo-400 cursor-pointer"
                                                    />
                                                </label>
                                                <label>
                                                    <span className="text-sm text-gray-600">Country</span>
                                                    <select
                                                        value={hotelCountry}
                                                        onChange={(e) => setHotelCountry(e.target.value)}
                                                        className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-indigo-400 focus:border-indigo-400 cursor-pointer"
                                                    >
                                                        <option value="">Select country</option>
                                                        {countryOptions}
                                                    </select>
                                                </label>
                                            </div>

                                            <div className="grid grid-cols-2 gap-3">
                                                <label>
                                                    <span className="text-sm text-gray-600">Check in</span>
                                                    <input
                                                        type="date"
                                                        value={checkIn}
                                                        onChange={(e) => setCheckIn(e.target.value)}
                                                        className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-indigo-400 focus:border-indigo-400 cursor-pointer"
                                                    />
                                                </label>
                                                <label>
                                                    <span className="text-sm text-gray-600">Check out</span>
                                                    <input
                                                        type="date"
                                                        value={checkOut}
                                                        onChange={(e) => setCheckOut(e.target.value)}
                                                        className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-indigo-400 focus:border-indigo-400 cursor-pointer"
                                                    />
                                                </label>
                                            </div>

                                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                                <label>
                                                    <span className="text-sm text-gray-600">Rooms</span>
                                                    <input
                                                        type="number"
                                                        min={1}
                                                        max={10}
                                                        value={rooms}
                                                        onChange={(e) => setRooms(Number(e.target.value))}
                                                        className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-indigo-400 focus:border-indigo-400 cursor-pointer"
                                                    />
                                                </label>
                                                <label>
                                                    <span className="text-sm text-gray-600">Adults</span>
                                                    <input
                                                        type="number"
                                                        min={1}
                                                        max={30}
                                                        value={adults}
                                                        onChange={(e) => setAdults(Number(e.target.value))}
                                                        className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-indigo-400 focus:border-indigo-400 cursor-pointer"
                                                    />
                                                </label>
                                                <label>
                                                    <span className="text-sm text-gray-600">Children</span>
                                                    <input
                                                        type="number"
                                                        min={0}
                                                        max={10}
                                                        value={children}
                                                        onChange={(e) => setChildren(Number(e.target.value))}
                                                        className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-indigo-400 focus:border-indigo-400 cursor-pointer"
                                                    />
                                                </label>
                                                <label>
                                                    <span className="text-sm text-gray-600">Infants</span>
                                                    <input
                                                        type="number"
                                                        min={0}
                                                        max={10}
                                                        value={infants}
                                                        onChange={(e) => setInfants(Number(e.target.value))}
                                                        className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-indigo-400 focus:border-indigo-400 cursor-pointer"
                                                    />
                                                </label>
                                            </div>

                                            {children > 0 && (
                                                <div className="space-y-2">
                                                    <span className="text-sm text-gray-600">Children ages</span>
                                                    <div className="grid grid-cols-2 gap-2">
                                                        {childAges.map((age, idx) => (
                                                            <input
                                                                key={idx}
                                                                type="number"
                                                                min={1}
                                                                max={17}
                                                                value={age}
                                                                onChange={(e) =>
                                                                    setChildAges((prev) => {
                                                                        const next = [...prev];
                                                                        next[idx] = Number(e.target.value);
                                                                        return next;
                                                                    })
                                                                }
                                                                className="rounded-md border-gray-200 shadow-sm p-2 cursor-pointer"
                                                            />
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {infants > 0 && (
                                                <div className="space-y-2">
                                                    <span className="text-sm text-gray-600">Infant ages</span>
                                                    <div className="grid grid-cols-2 gap-2">
                                                        {infantAges.map((age, idx) => (
                                                            <input
                                                                key={idx}
                                                                type="number"
                                                                min={0}
                                                                max={3}
                                                                value={age}
                                                                onChange={(e) =>
                                                                    setInfantAges((prev) => {
                                                                        const next = [...prev];
                                                                        next[idx] = Number(e.target.value);
                                                                        return next;
                                                                    })
                                                                }
                                                                className="rounded-md border-gray-200 shadow-sm p-2 cursor-pointer"
                                                            />
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            <label>
                                                <span className="text-sm text-gray-600">Residence</span>
                                                <input
                                                    value={residence}
                                                    onChange={(e) => setResidence(e.target.value)}
                                                    placeholder="Address or residence"
                                                    className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-indigo-400 focus:border-indigo-400 cursor-pointer"
                                                />
                                            </label>

                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                <label>
                                                    <span className="text-sm text-gray-600">Nationality</span>
                                                    <select
                                                        value={nationality || hotelCountry}
                                                        onChange={(e) => setNationality(e.target.value)}
                                                        className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-indigo-400 focus:border-indigo-400 cursor-pointer"
                                                    >
                                                        <option value="">Select nationality</option>
                                                        {countryOptions}
                                                    </select>
                                                </label>

                                                <label>
                                                    <span className="text-sm text-gray-600">Contact number</span>
                                                    <input
                                                        value={hotelContact}
                                                        onChange={(e) => setHotelContact(e.target.value)}
                                                        className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-indigo-400 focus:border-indigo-400 cursor-pointer"
                                                    />
                                                </label>
                                            </div>

                                            <label>
                                                <span className="text-sm text-gray-600">Email</span>
                                                <input
                                                    type="email"
                                                    value={hotelEmail}
                                                    onChange={(e) => setHotelEmail(e.target.value)}
                                                    className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-indigo-400 focus:border-indigo-400 cursor-pointer"
                                                />
                                            </label>

                                            <div className="flex gap-2">
                                                <button
                                                    type="submit"
                                                    className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition cursor-pointer transform hover:-translate-y-0.5 shadow-sm"
                                                >
                                                    Check Availability
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setHotelCity("");
                                                        setHotelCountry("");
                                                        setCheckIn("");
                                                        setCheckOut("");
                                                        setRooms(1);
                                                        setAdults(2);
                                                        setChildren(0);
                                                        setInfants(0);
                                                        setResidence("");
                                                        setHotelContact("");
                                                        setHotelEmail("");
                                                    }}
                                                    className="flex-1 border border-gray-200 py-2 rounded-lg hover:bg-gray-50 transition cursor-pointer"
                                                >
                                                    Reset
                                                </button>
                                            </div>
                                        </div>
                                    ) : null}

                                    {activeTab === "Flight" ? (
                                        <div className="space-y-3 animate-fade-in">
                                            <div className="flex gap-2 items-center text-sm">
                                                <label className="inline-flex items-center space-x-2">
                                                    <input
                                                        type="radio"
                                                        name="trip"
                                                        checked={tripType === "oneway"}
                                                        onChange={() => setTripType("oneway")}
                                                        className="form-radio cursor-pointer"
                                                    />
                                                    <span>One way</span>
                                                </label>
                                                <label className="inline-flex items-center space-x-2">
                                                    <input
                                                        type="radio"
                                                        name="trip"
                                                        checked={tripType === "round"}
                                                        onChange={() => setTripType("round")}
                                                        className="cursor-pointer"
                                                    />
                                                    <span>Round trip</span>
                                                </label>
                                                <label className="inline-flex items-center space-x-2">
                                                    <input
                                                        type="radio"
                                                        name="trip"
                                                        checked={tripType === "multi"}
                                                        onChange={() => setTripType("multi")}
                                                        className="cursor-pointer"
                                                    />
                                                    <span>Multi city</span>
                                                </label>
                                            </div>

                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                <label>
                                                    <span className="text-sm text-gray-600">Flying from</span>
                                                    <select
                                                        value={fromCountry}
                                                        onChange={(e) => setFromCountry(e.target.value)}
                                                        className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-indigo-400 focus:border-indigo-400 cursor-pointer"
                                                    >
                                                        <option value="">Select origin</option>
                                                        {countryOptions}
                                                    </select>
                                                </label>
                                                <label>
                                                    <span className="text-sm text-gray-600">To</span>
                                                    <select
                                                        value={toCountry}
                                                        onChange={(e) => setToCountry(e.target.value)}
                                                        className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-indigo-400 focus:border-indigo-400 cursor-pointer"
                                                    >
                                                        <option value="">Select destination</option>
                                                        {countryOptions}
                                                    </select>
                                                </label>
                                            </div>

                                            <div className="grid grid-cols-2 gap-3">
                                                <label>
                                                    <span className="text-sm text-gray-600">Departing</span>
                                                    <input
                                                        type="date"
                                                        value={departing}
                                                        onChange={(e) => setDeparting(e.target.value)}
                                                        className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-indigo-400 focus:border-indigo-400 cursor-pointer"
                                                    />
                                                </label>
                                                <label>
                                                    <span className="text-sm text-gray-600">Returning</span>
                                                    <input
                                                        type="date"
                                                        value={returning}
                                                        onChange={(e) => setReturning(e.target.value)}
                                                        disabled={tripType === "oneway"}
                                                        className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-indigo-400 focus:border-indigo-400 disabled:opacity-50 cursor-pointer"
                                                    />
                                                </label>
                                            </div>

                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                <label>
                                                    <span className="text-sm text-gray-600">Class</span>
                                                    <select
                                                        value={flightClass}
                                                        onChange={(e) => setFlightClass(e.target.value)}
                                                        className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-indigo-400 focus:border-indigo-400 cursor-pointer"
                                                    >
                                                        <option>Economy</option>
                                                        <option>Premium Economy</option>
                                                        <option>Business</option>
                                                        <option>First</option>
                                                    </select>
                                                </label>
                                                <label>
                                                    <span className="text-sm text-gray-600">Nationality</span>
                                                    <select
                                                        value={flightNationality}
                                                        onChange={(e) => setFlightNationality(e.target.value)}
                                                        className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-indigo-400 focus:border-indigo-400 cursor-pointer"
                                                    >
                                                        <option value="">Select nationality</option>
                                                        {countryOptions}
                                                    </select>
                                                </label>
                                            </div>

                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                <label>
                                                    <span className="text-sm text-gray-600">Contact</span>
                                                    <input
                                                        value={flightContact}
                                                        onChange={(e) => setFlightContact(e.target.value)}
                                                        placeholder="+8801XXXXXXXXX"
                                                        className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-indigo-400 focus:border-indigo-400 cursor-pointer"
                                                    />
                                                </label>
                                                <label>
                                                    <span className="text-sm text-gray-600">Email</span>
                                                    <input
                                                        type="email"
                                                        value={flightEmail}
                                                        onChange={(e) => setFlightEmail(e.target.value)}
                                                        className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-indigo-400 focus:border-indigo-400 cursor-pointer"
                                                    />
                                                </label>
                                            </div>

                                            <div className="flex gap-2">
                                                <button
                                                    type="submit"
                                                    className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition cursor-pointer transform hover:-translate-y-0.5 shadow-sm"
                                                >
                                                    Search Flights
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setFromCountry("");
                                                        setToCountry("");
                                                        setDeparting("");
                                                        setReturning("");
                                                        setTripType("oneway");
                                                        setFlightClass("Economy");
                                                        setFlightContact("");
                                                        setFlightEmail("");
                                                        setFlightNationality("");
                                                    }}
                                                    className="flex-1 border border-gray-200 py-2 rounded-lg hover:bg-gray-50 transition cursor-pointer"
                                                >
                                                    Reset
                                                </button>
                                            </div>
                                        </div>
                                    ) : null}
                                </>
                            )}
                        </form>
                    </div>
                </div>
            </div>

            {/* Simple animations (tailwind utilities rely on your config for custom classes like animate-fade-in) */}
            <style>{`
                @keyframes fadeInUp {
                    from {opacity:0; transform: translateY(6px);}
                    to {opacity:1; transform: translateY(0);}
                }
                .animate-fade-in { animation: fadeInUp .38s ease both; }

                /* Form-wide input pointer + subtle interactions */
                .hero-form input,
                .hero-form select,
                .hero-form textarea,
                .hero-form button,
                .hero-form .form-radio {
                    cursor: pointer;
                    transition: box-shadow .18s ease, transform .14s ease, border-color .12s ease;
                }

                /* Focus & hover visuals */
                .hero-form input:focus,
                .hero-form select:focus,
                .hero-form textarea:focus {
                    outline: none;
                    box-shadow: 0 8px 22px rgba(99,102,241,0.08);
                    transform: translateY(-2px);
                    border-color: rgba(99,102,241,0.9);
                }

                .hero-form button:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 12px 32px rgba(99,102,241,0.10);
                }

                /* Disabled look */
                .hero-form input:disabled,
                .hero-form select:disabled {
                    cursor: not-allowed;
                    opacity: 0.6;
                    transform: none;
                    box-shadow: none;
                }

                /* Small lift animation for form sections */
                .hero-form > * {
                    will-change: transform;
                    backface-visibility: hidden;
                }
            `}</style>
        </section>
    );
};

export default Hero;