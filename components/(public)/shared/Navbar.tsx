import { companyName, contactNo, e_mail, fb_link, insta_link, youTube_link } from "@/lib/data";
import { Mail, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";

export default function Navbar() {
    return (
        <header className="bg-card">
            {/* {session?.user && (
        <div className="bg-[#0d1117] text-white font-mono text-[10px] sm:text-xs py-1.5 px-4 sm:px-10 flex justify-between items-center w-full z-70 sticky top-0 border-b border-white/5 backdrop-blur-md">
          <div className="flex items-center gap-3 sm:gap-6">
            <div className="flex items-center gap-2">
              <span className="text-white font-bold">{session?.user?.email}</span>
              <Link
                href="/dashboard"
                className="flex items-center gap-1.5 hover:text-white hover:bg-white/5 px-2 py-0.5 rounded transition-all underline decoration-primary/30 underline-offset-4"
              >
                <LayoutDashboard className="w-3 h-3 text-blue-400" />
                Dashboard
              </Link>
            </div>
            <div className="hidden lg:flex items-center gap-4 border-l border-white/10">
              <Link
                href="/dashboard/services/add"
                className="flex items-center gap-1.5 hover:text-blue-400 transition"
              >
                <Wrench className="w-3 h-3" />
                Service
              </Link>
              <Link
                href="/dashboard/blog/add"
                className="flex items-center gap-1.5 hover:text-sky-400 transition"
              >
                <FileText className="w-3 h-3" />
                Blog
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 bg-primary/40 px-3 py-1 rounded-full border border-white/5">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              <span className="text-white italic">{session.user.name || "admin"}</span>
            </div>
            <button
              onClick={() => signOut()}
              className="group flex items-center cursor-pointer gap-1.5 text-white hover:text-red-400 transition-colors"
            >
              <LogOut className="w-3 h-3 group-hover:rotate-12 transition-transform" />
              exit()
            </button>
          </div>
        </div>
      )} */}

            {/* ── Top Info Bar ── */}
            <div className="bg-primary hidden lg:flex text-primary-foreground text-sm justify-between items-center px-20 py-3">
                <div className="flex gap-6 items-center">
                    <span className="flex items-center gap-2">
                        <Mail className="w-4 h-4" /> {e_mail}
                    </span>
                    <span className="flex items-center gap-2">
                        <Phone className="w-4 h-4" /> {contactNo}
                    </span>
                </div>
                <div className="flex gap-4">
                    {[
                        { href: fb_link, Icon: FaFacebook },
                        { href: insta_link, Icon: FaInstagram },
                        { href: youTube_link, Icon: FaYoutube },
                    ].map(({ href, Icon }) => (
                        <a key={href} href={href} target="_blank" rel="noopener noreferrer">
                            <Icon className="w-4 h-4" />
                        </a>
                    ))}
                </div>
            </div>
            <nav className="sticky top-0 z-50 shadow flex justify-between w-11/12 mx-auto py-2 md:py-4">
                <div className="flex justify-between items-center w-11/12 mx-auto">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="relative w-24 md:w-32 h-full shrink-0">
                            <Image
                                src="/logo/long_logo.png"
                                alt="Logo"
                                width={112}
                                height={112}
                                sizes="112px"
                                className="w-36 h-auto object-left object-contain"
                                style={{ width: "112px", height: "auto" }}
                            />
                        </div>
                    </Link>
                </div>
            </nav>
        </header>
    )
}