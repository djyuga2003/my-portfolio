"use client";

import { FaGithub, FaLinkedin, FaInstagram, FaXTwitter } from "react-icons/fa6";

const socialLinks = [
    { name: "Github", icon: FaGithub, url: "https://github.com/djyuga2003" },
    { name: "LinkedIn", icon: FaLinkedin, url: "https://www.linkedin.com/in/rishi-sundaram-vr/" }, // Placeholder URL, best guess or generic
    { name: "X", icon: FaXTwitter, url: "https://x.com/rishi_sundaram" },
    // { name: "Instagram", icon: FaInstagram, url: "https://instagram.com" },
];

export default function Handles() {
    return (
        <div className="flex gap-4 items-center">
            {socialLinks.map((social) => (
                <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-flex items-center justify-center p-[1px] overflow-hidden rounded-full transition-all duration-300 hover:scale-110"
                >
                    {/* Gradient Border Layer */}
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full" />

                    {/* Inner Content Layer */}
                    <div className="relative flex items-center justify-center rounded-full p-2.5 transition-all group-hover:bg-opacity-90">
                        <social.icon className="w-5 h-5 text-black transition-colors group-hover:text-emerald-400" />
                    </div>
                </a>
            ))}
        </div>
    );
}