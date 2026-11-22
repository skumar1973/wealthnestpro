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
                className="rounded-lg"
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
              <li><a href="/admin/login" className="hover:text-slate-900 dark:hover:text-white transition-colors">Moderator</a></li>
            </ul>
          </div>
          {/* Column 3: Follow Us */}
              <div>
                <h3 className="text-slate-900 dark:text-white font-semibold mb-4 text-sm uppercase tracking-wider">Follow Us</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Stay connected on our social channels.</p>
                <div className="flex gap-x-4">
                  {/* Twitter/X Icon  */}
                  <a href="https://x.com/wealthnestpro" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-slate-200 hover:bg-slate-300 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-white rounded-full transition-colors" 
                    aria-label="Twitter"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                  </a>
                  {/* Facebook Icon */}
                  <a href="https://www.facebook.com/profile.php?id=61595924676178" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-slate-200 hover:bg-slate-300 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-white rounded-full transition-colors inline-flex items-center justify-center" 
                    aria-label="Facebook"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12z" />
                    </svg>
                  </a>
                  
                  <a 
                    href="https://www.instagram.com/wealthnestpro.in" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-slate-200 hover:bg-slate-300 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-white rounded-full transition-colors"
                    aria-label="Instagram"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 8 0zm0 1.44c2.138 0 2.39.008 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.39-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.282.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.39.046-3.232c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.275.843-.039 1.096-.046 3.233-.046zM8 3.893A4.107 4.107 0 1 0 12.107 8 4.107 4.107 0 0 0 8 3.893zm0 6.775A2.668 2.668 0 1 1 10.668 8 2.668 2.668 0 0 1 8 10.668z"/>
                      <path d="M12.146 5.146a.5.5 0 1 1 .708-.708.5.5 0 0 1-.708.708z"/>
                    </svg>
                  </a>
                  {/* <a
                    href="https://www.instagram.com/wealthnestpro/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow WealthNestPro on Instagram"
                    className="text-slate-600 hover:text-pink-600
                              dark:text-slate-300 dark:hover:text-pink-400
                              transition-colors"
                  >
                    <Instagram size={22} />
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
