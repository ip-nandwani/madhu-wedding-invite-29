"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
	{ label: "Home", href: "#hero", icon: HomeIcon },
	{ label: "Events", href: "#events", icon: CalendarIcon },
	{ label: "RSVP", href: "#rsvp", icon: HeartIcon },
	{ label: "Share", href: "#footer", icon: ShareIcon },
];

function HomeIcon() {
	return (
		<svg
			width="20"
			height="20"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
			<polyline points="9 22 9 12 15 12 15 22" />
		</svg>
	);
}

function CalendarIcon() {
	return (
		<svg
			width="20"
			height="20"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
			<line x1="16" y1="2" x2="16" y2="6" />
			<line x1="8" y1="2" x2="8" y2="6" />
			<line x1="3" y1="10" x2="21" y2="10" />
		</svg>
	);
}

function HeartIcon() {
	return (
		<svg
			width="20"
			height="20"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
		</svg>
	);
}

function ShareIcon() {
	return (
		<svg
			width="20"
			height="20"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<circle cx="18" cy="5" r="3" />
			<circle cx="6" cy="12" r="3" />
			<circle cx="18" cy="19" r="3" />
			<line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
			<line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
		</svg>
	);
}

export default function MobileNav() {
	const [activeSection, setActiveSection] = useState("hero");
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			setIsVisible(window.scrollY > 300);

			const sections = ["hero", "events", "rsvp", "footer"];
			for (const section of [...sections].reverse()) {
				const el = document.getElementById(section);
				if (el) {
					const rect = el.getBoundingClientRect();
					if (rect.top <= window.innerHeight / 2) {
						setActiveSection(section);
						break;
					}
				}
			}
		};

		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const handleClick = (href: string) => {
		const id = href.replace("#", "");
		const el = document.getElementById(id);
		if (el) el.scrollIntoView({ behavior: "smooth" });
	};

	return (
		<AnimatePresence>
			{isVisible && (
				<motion.nav
					initial={{ y: 100, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					exit={{ y: 100, opacity: 0 }}
					transition={{ type: "spring", stiffness: 300, damping: 30 }}
					className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
				>
					<div className="mx-3 mb-3 rounded-2xl bg-[#5F1724]/95 backdrop-blur-xl border border-gold/20 shadow-lg shadow-[#3F1018]/20">
						<div className="flex items-center justify-around py-2 px-1">
							{navItems.map((item) => {
								const isActive = activeSection === item.href.replace("#", "");
								const Icon = item.icon;
								return (
									<button
										key={item.href}
										onClick={() => handleClick(item.href)}
										className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors relative"
									>
										{isActive && (
											<motion.div
												layoutId="activeTab"
												className="absolute inset-0 bg-gold/15 rounded-xl"
												transition={{ type: "spring", stiffness: 400, damping: 30 }}
											/>
										)}
										<span
											className={`relative z-10 transition-colors ${
												isActive ? "text-gold" : "text-cream/60"
											}`}
										>
											<Icon />
										</span>
										<span
											className={`relative z-10 text-[10px] font-medium transition-colors ${
												isActive ? "text-gold" : "text-cream/60"
											}`}
											style={{ fontFamily: "var(--font-poppins)" }}
										>
											{item.label}
										</span>
									</button>
								);
							})}
						</div>
					</div>
				</motion.nav>
			)}
		</AnimatePresence>
	);
}
