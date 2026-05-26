"use client";
import Image from "next/image";
import { Phone, MapPin, Mail } from "lucide-react";
import { FaInstagram, FaFacebook, FaTiktok } from "react-icons/fa";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  address,
  companyName,
  contactNo,
  e_mail,
  fb_link,
  insta_link,
  tiktok_link,
} from "@/lib/data";

const routes = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About Us" },
  { path: "/blog", label: "Blog" },
  { path: "/contact", label: "Contact Us" },
];

export default function Footer() {
  const pathname = usePathname();

  const linkClass = (path: string) =>
    pathname === path
      ? "text-primary font-bold underline underline-offset-4 decoration-primary decoration-2"
      : "text-gray-400 hover:text-primary transition-colors duration-200 underline-offset-4 decoration-primary decoration-2 hover:underline";

  return (
    <footer className="bg-card text-white">

      {/* ── Main grid ── */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* ── Brand column ── */}
          <div className="sm:col-span-2 lg:col-span-1 flex flex-col gap-4">
            <Image
              src="/logo/logo.png"
              alt={`${companyName} logo`}
              width={112}
              height={112}
              sizes="112px"
              className="w-24 h-auto object-contain rounded-xl bg-primary/5 border border-primary p-2"
            />
            <div>
              <h2 className="text-lg font-bold text-white">{companyName}</h2>
              <p className="text-primary font-semibold text-sm mt-0.5">
                Quality Refurbished
              </p>
              <p className="text-gray-500 text-sm">Sustainably Sourced</p>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-4 mt-1">
              <a
                href={fb_link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-gray-400 hover:text-primary transition-colors duration-200"
              >
                <FaFacebook className="w-5 h-5" />
              </a>
              <a
                href={insta_link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-gray-400 hover:text-primary transition-colors duration-200"
              >
                <FaInstagram className="w-5 h-5" />
              </a>
              <a
                href={tiktok_link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="text-gray-400 hover:text-primary transition-colors duration-200"
              >
                <FaTiktok className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* ── Quick Links ── */}
          <div>
            <h3 className="text-sm font-black tracking-widest uppercase text-white mb-5">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3">
              {routes.map((route) => (
                <li key={route.path}>
                  <Link href={route.path} className={`text-sm ${linkClass(route.path)}`}>
                    {route.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Contact ── */}
          <div>
            <h3 className="text-sm font-black tracking-widest uppercase text-white mb-5">
              Contact Us
            </h3>
            <div className="flex flex-col gap-4">
              <a
                href={`tel:${contactNo}`}
                className="flex items-center gap-3 text-sm text-gray-400 hover:text-primary transition-colors duration-200 group"
              >
                <span className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-primary/30 transition-colors">
                  <Phone className="w-3.5 h-3.5" />
                </span>
                {contactNo}
              </a>

              <a
                href={`mailto:${e_mail}`}
                className="flex items-center gap-3 text-sm text-gray-400 hover:text-primary transition-colors duration-200 group break-all"
              >
                <span className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-primary/30 transition-colors">
                  <Mail className="w-3.5 h-3.5" />
                </span>
                {e_mail}
              </a>

              <div className="flex items-start gap-3 text-sm text-gray-400">
                <span className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5" />
                </span>
                <span className="leading-relaxed">{address}</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-5
                        flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-500 text-center sm:text-left">
            © 2026 {companyName}. All rights reserved.
          </p>
          <a href="http://probash.com" target="_blank" className="text-xs text-primary hover:text-primary/70 font-semibold transition tracking-wide uppercase">
            Developed by Probash
          </a>
        </div>
      </div>
    </footer>
  );
}