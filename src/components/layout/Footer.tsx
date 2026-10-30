"use client";
import Link from "next/link";
import Image from 'next/image';
import { usePathname } from "next/navigation";
import { use, useState } from "react";

import Container from "../ui/Container";
import VisitorCounter from "@/components/visitor-counter";

export default function Footer() {
  const year = new Date().getFullYear();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname.startsWith(href);
  };
  return (
    <footer className="bg-slate-50 text-slate-600 dark:bg-slate-900 dark:text-slate-300 py-12 px-6 transition-colors duration-200">
      <Container>
         {/* 3-Column Grid Container  */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-slate-200 dark:border-slate-800 pb-8">
           {/* Column 1: Company Info & Copyright  */}
          <div className="flex flex-col justify-between">
              {/* Brand */}
              <Link
                href="/"
                className="flex items-center gap-3"
                onClick={() => setMobileOpen(false)}
              >
              <Image 
                src="/logo.svg" 
                alt="Company Logo" 
                width={80} 
                height={80} 
                priority
              />
              </Link>
              <div>
                <h2 className="text-slate-900 dark:text-white text-lg font-bold mb-3">WealthNestPro.in</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm">
                    Trusted loan guidance with expert support and lender access.
                  </p>
              </div>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-6 md:mt-0"> © {year} WealthNestPro.in - All rights reserved.</p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-6 md:mt-0">Goverment of India, Ministry of Micro, Small amd Medium Experprise</p>
              <p className="text-xs uppercase text-slate-400 dark:text-slate-500 mt-6 md:mt-0">Shivaay Associates</p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-6 md:mt-0">Registration : UDYAM-HR-05-0101024</p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-6 md:mt-0">GST : 06AXKPR8594B1Z0</p>
              <VisitorCounter />
          </div> 

        
         {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-slate-900 dark:text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li><a href="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">Home</a></li>
              <li><a href="/about" className="hover:text-slate-900 dark:hover:text-white transition-colors">About</a></li>
              <li><a href="/services" className="hover:text-slate-900 dark:hover:text-white transition-colors">Services</a></li>
              <li><a href="/contact" className="hover:text-slate-900 dark:hover:text-white transition-colors">Contact</a></li>
              <li><a href="/privacy-policy" className="hover:text-slate-900 dark:hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="/terms" className="hover:text-slate-900 dark:hover:text-white transition-colors">Terms & Conditions</a></li>
              <li><a href="/disclaimer" className="hover:text-slate-900 dark:hover:text-white transition-colors">Disclaimer</a></li>
            </ul>
          </div>
          {/* Column 3: Follow Us */}
              <div>
                <h3 className="text-slate-900 dark:text-white font-semibold mb-4 text-sm uppercase tracking-wider">Follow Us</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Stay connected on our social channels.</p>
                <div className="flex gap-x-4">
                  {/* Twitter/X Icon  */}
                  <a href="https://twitter.com" className="p-2 bg-slate-200 hover:bg-slate-300 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-white rounded-full transition-colors" aria-label="Twitter">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                  </a>
                  {/* Facebook Icon */}
                  <a 
                    href="https://www.facebook.com/profile.php?id=61595924676178" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-slate-200 hover:bg-slate-300 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-white rounded-full transition-colors inline-flex items-center justify-center" 
                    aria-label="Facebook"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12z" />
                    </svg>
                  </a>
                  {/* WhatsApp Icon
                  <a 
                    href="https://wa.me" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-slate-200 hover:bg-slate-300 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-white rounded-full transition-colors inline-flex items-center justify-center" 
                    aria-label="WhatsApp"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.454L0 24zm6.59-4.846c1.6.95 3.167 1.451 4.796 1.452 5.532 0 10.032-4.502 10.035-10.04.001-2.683-1.04-5.204-2.934-7.1a9.914 9.914 0 00-7.091-2.946c-5.54 0-10.043 4.504-10.046 10.042-.001 1.73.473 3.414 1.373 4.915l-.995 3.633 3.72-.975zm10.741-6.993c-.302-.152-1.791-.883-2.069-.984-.278-.102-.48-.152-.68.151-.2.304-.777.984-.952 1.187-.176.203-.351.228-.653.076-.301-.152-1.272-.469-2.422-1.496-.895-.798-1.5-1.784-1.675-2.088-.175-.304-.019-.468.132-.619.136-.136.302-.354.453-.531.151-.177.202-.303.302-.505.101-.202.051-.38-.025-.531-.076-.152-.68-1.643-.932-2.25-.245-.591-.495-.51-.68-.519-.176-.009-.378-.011-.58-.011-.202 0-.531.076-.809.38-.278.304-1.062 1.039-1.062 2.535 0 1.497 1.088 2.943 1.239 3.146.152.203 2.142 3.272 5.19 4.587.725.313 1.291.5 1.734.641.729.232 1.391.199 1.916.12.584-.087 1.791-.733 2.043-1.442.252-.709.252-1.316.176-1.442-.075-.127-.278-.203-.58-.354z" />
                    </svg>
                  </a> */}
                </div>
                <div className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                <p >Office Location</p>
                {/* <svg xmlns="http://www.w3.org/2000/svg" className="icon icon-location" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path fill="#0a3d62" d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z"/>
                </svg> */}
                <a href="https://www.google.com/maps/search/?api=1&query=Emerald+Plaza%2C+Golf+Course+Ext+Rd%2C+Sector+65%2C+Gurugram%2C+Haryana+122101" target="_blank" rel="noopener">Unit no 418, Emerald Plaza, Golf Course Ext Rd, Sector-65, Gurugram, Haryana - 122018 (INDIA)</a>
                
                <a className="map-link" href="https://www.google.com/maps/search/?api=1&query=Emerald+Plaza%2C+Golf+Course+Ext+Rd%2C+Sector+65%2C+Gurugram%2C+Haryana+122101" target="_blank" rel="noopener" aria-label="Open map">
                  {/* <!-- map icon --> */}
                  {/* <svg xmlns="http://www.w3.org/2000/svg" className="icon icon-map" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path fill="#0a3d62" d="M20.5 3l-5.5 2.2L9 3 3.5 5v14l6-2.2 6 2.2 5.5-2.2V3zM9 19.8l-4.5 1.6V6.2L9 4.6v15.2zM15 19.8V4.6l4.5 1.6v15.2L15 19.8z"/>
                  </svg> */}
                </a>
                <p>
                Mobile: 
                {/* <svg xmlns="http://www.w3.org/2000/svg" className="icon icon-phone" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path fill="#0a3d62" d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 01.99-.24 11.36 11.36 0 003.55.57 1 1 0 011 1v3.5a1 1 0 01-1 1A17 17 0 013 5a1 1 0 011-1h3.5a1 1 0 011 1 11.36 11.36 0 00.57 3.55 1 1 0 01-.24.99l-2.21 2.25z"/>
                </svg> */}
                <a href="tel:+919818933958">+91 981-893-3958</a>
              </p>
              <p>
                Email: support@wealthnestpro.in
              </p>
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                <a
                        href="https://engineering-services-site.onrender.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs text-slate-800 transition-colors hover:text-blue-700 dark:text-slate-200 dark:hover:text-blue-400"
                >Engineered by Northstar Engineering
                </a>
                </span>
              </div>
            </div>
          <div>
          </div>
</Container>
</footer>
);
}
