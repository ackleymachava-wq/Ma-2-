"use client"

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import Image from 'next/image'
// import { useTranslations } from 'next-intl'

interface NavbarProps {
    open: boolean;
    setOpen: (_: boolean) => void;
}


// const links = [
//     {
//         label: 'Lawyers',
//         path: '/'
//     },
//     {
//         label: 'Law Firms',
//         path: '/'
//     },
//     {
//         label: 'In-House Legal',
//         path: '/'
//     },
//     {
//         label: 'About Us',
//         path: '/'
//     },
//     {
//         label: 'Insights',
//         path: '/'
//     }
// ]

const navLinks = [
    { name: "Início", href: "#home" },
    { name: "Serviços", href: "#services" },
    { name: "Sobre Nós", href: "#about-us" },
    { name: "Contacto", href: "#contact" },
];


const Navbar: React.FC = () => {

    // const t = useTranslations("Navbar")

    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -80 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6 }}
            className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur-sm shadow-sm" : "bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto pr-2 md:pr-4 flex items-center justify-between h-16">
                {/* Logo */}
                <Link href="/" className="text-2xl font-semibold text-[#E52320]">
                    {/* <span className="text-[#1C2F45]">Nhampule</span>{" "}
          <span className="font-light text-gray-700">| Advocacia</span> */}
          {scrolled ? <Image src='/nhampule-logo-03.png' width={300} height={300} alt='Nhampule Logo' className='w-35 lg:w-42.5' />
                    : <Image src='/nhampule-logo-03-white.png' width={300} height={300} alt='Nhampule Logo' className='w-35 lg:w-42.5' />}
                </Link>

                {/* Menu */}
                <div className="hidden md:flex items-center gap-10">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={`text-sm uppercase font-bold transition-colors duration-200 ${scrolled
                                    ? "text-gray-800 hover:text-[#E52320]"
                                    : "text-white hover:text-[#E52320]"
                                }`}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>
            </div>
        </motion.nav>
    )
}

export default Navbar