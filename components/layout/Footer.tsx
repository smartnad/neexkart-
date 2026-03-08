"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Github, Twitter, Linkedin } from "lucide-react";
import Image from "next/image";

export function Footer() {
    return (
        <motion.footer
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="pt-16 pb-24 md:pb-12 bg-slate-50 border-t border-border mt-0 relative z-50"
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-10 md:mb-12">
                    {/* Brand Column */}
                    <div className="sm:col-span-2 md:col-span-1 space-y-4">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="relative w-[44px] h-[44px] rounded-full bg-white flex items-center justify-center shadow-[0_4px_14px_rgba(17,31,162,0.25)] ring-1 ring-primary/20 transition-all duration-300 hover:shadow-[0_4px_20px_rgba(84,120,255,0.4)] hover:ring-secondary/50 hover:-translate-y-0.5">
                                <Image src="/images/logo_nobg.png" alt="NeexkartX Logo" width={32} height={32} className="object-contain" />
                            </div>
                            <span className="font-display font-bold text-xl tracking-tight text-foreground">Neexkart</span>
                        </Link>
                        <p className="text-muted-foreground leading-relaxed text-sm max-w-xs">
                            Architecting robust digital solutions for tomorrow's businesses.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <a href="#" className="w-9 h-9 rounded-full bg-white border border-border flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary transition-all shadow-sm">
                                <Github size={16} />
                            </a>
                            <a href="#" className="w-9 h-9 rounded-full bg-white border border-border flex items-center justify-center text-slate-400 hover:text-sky-500 hover:border-sky-500 transition-all shadow-sm">
                                <Twitter size={16} />
                            </a>
                            <a href="#" className="w-9 h-9 rounded-full bg-white border border-border flex items-center justify-center text-slate-400 hover:text-blue-700 hover:border-blue-700 transition-all shadow-sm">
                                <Linkedin size={16} />
                            </a>
                        </div>
                    </div>

                    {/* Sitemap */}
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">Company</h4>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li><Link href="/about" className="hover:text-primary transition-colors block py-0.5">About Us</Link></li>
                            <li><Link href="/projects" className="hover:text-primary transition-colors block py-0.5">Projects</Link></li>
                            <li><Link href="/process" className="hover:text-primary transition-colors block py-0.5">Process</Link></li>
                            <li><Link href="/contact" className="hover:text-primary transition-colors block py-0.5">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">Services</h4>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li><Link href="/services" className="hover:text-primary transition-colors block py-0.5">Android App Dev</Link></li>
                            <li><Link href="/services" className="hover:text-primary transition-colors block py-0.5">Custom Web Dev</Link></li>
                            <li><Link href="/services" className="hover:text-primary transition-colors block py-0.5">SEO & Digital Marketing</Link></li>
                            <li><Link href="/services" className="hover:text-primary transition-colors block py-0.5">Graphics & Branding</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">Connect</h4>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li><a href="mailto:contact@neexkart.com" className="hover:text-primary transition-colors break-all">contact@neexkart.com</a></li>
                            <li><a href="https://wa.me/919127840119" className="hover:text-primary transition-colors">+91 9127840119</a></li>
                            <li className="pt-3">
                                <a href="/contact" className="inline-flex items-center text-xs font-bold text-primary uppercase tracking-wide border-b border-primary/20 pb-0.5 hover:border-primary transition-colors">
                                    Initialize Project <span className="ml-1">&rarr;</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground text-center md:text-left">
                    <p>&copy; {new Date().getFullYear()} NeexkartX Development. All Rights Reserved. | A Digital Marketing Agency.</p>
                    <div className="flex gap-6">
                        <Link href="/terms" className="hover:text-primary transition-colors">Terms & Conditions</Link>
                        <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
                        <Link href="/refund" className="hover:text-primary transition-colors">Refund Policy</Link>
                    </div>
                </div>
            </div>
        </motion.footer>
    );
}
