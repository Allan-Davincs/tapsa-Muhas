"use client";

import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, LockKeyhole } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="site-chrome w-full bg-dark-green text-on-dark-green mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand Column */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <img src="/images/tapsa-day/tapsa-logo.jpeg" alt="TAPSA logo" className="w-10 h-10 object-contain rounded-full border border-outline" />
              <div className="flex flex-col">
                <span className="text-lg font-extrabold text-on-dark-green tracking-tight font-display">
                  TAPSA MUHAS
                </span>
                <span className="text-xs text-on-dark-green-muted tracking-wider uppercase font-semibold">
                  Tanzania Pharmaceutical Students' Association
                </span>
              </div>
            </div>
            <p className="text-sm text-on-dark-green-muted font-body leading-relaxed">
              Official student-led chapter at Muhimbili University of Health and Allied Sciences (MUHAS). Empowering pharmacy students for excellence in healthcare.
            </p>
            <div className="text-sm font-bold text-on-dark-green-muted italic">
              "TAPSA RISE, TAPSA SHINE"
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="text-base font-bold text-on-dark-green font-display border-b border-outline/30 pb-2">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-on-dark-green-muted font-body">
              <li>
                <Link href="/about" className="hover:text-on-dark-green transition-colors">
                  Who We Are
                </Link>
              </li>
              <li>
                <Link href="/about/leadership" className="hover:text-on-dark-green transition-colors">
                  Chapter Leadership
                </Link>
              </li>
              <li>
                <Link href="/publication/library" className="hover:text-on-dark-green transition-colors">
                  Library & Notes
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-on-dark-green transition-colors">
                  News & Events
                </Link>
              </li>
              <li>
                <Link href="/membership" className="hover:text-on-dark-green transition-colors">
                  Join TAPSA
                </Link>
              </li>
            </ul>
          </div>

          {/* Services & Admin */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <h3 className="text-base font-bold text-on-dark-green font-display border-b border-outline/30 pb-2">
              Services
            </h3>
            <ul className="space-y-2 text-sm text-on-dark-green-muted font-body">
              <li>
                <Link href="/services" className="hover:text-on-dark-green transition-colors">
                  Stationery & Printing
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-on-dark-green transition-colors">
                  Academic Mentorship
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-on-dark-green transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="hover:text-on-dark-green-muted/70 hover:text-on-dark-green transition-colors text-xs pt-2 block">
                  <span className="inline-flex min-h-[44px] items-center gap-2"><LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" />Admin Portal</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="text-base font-bold text-on-dark-green font-display border-b border-outline/30 pb-2">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm text-on-dark-green-muted font-body">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-on-dark-green shrink-0 mt-0.5" />
                <span>MUHAS Campus, Upanga, Dar es Salaam, Tanzania</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-5 h-5 text-on-dark-green shrink-0" />
                <a href="mailto:tapsamuhas2019@gmail.com" className="hover:underline">
                  tapsamuhas2019@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-5 h-5 text-on-dark-green shrink-0" />
                <a href="tel:+255761964341" className="hover:underline">
                  +255 761 964 341
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-outline/20 flex flex-col sm:flex-row items-center justify-between text-xs text-on-dark-green-muted gap-4">
          <p>© {new Date().getFullYear()} TAPSA MUHAS Chapter. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/about/constitution" className="hover:underline">Constitution</Link>
            <Link href="/contact" className="hover:underline">Support</Link>
            <Link href="/admin/login" className="hover:underline">Admin Login</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
