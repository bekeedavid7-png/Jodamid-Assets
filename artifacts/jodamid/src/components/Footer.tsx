import { Link } from "@tanstack/react-router";
import { Instagram, Phone, Mail, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import { waLink } from "@/services/api";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border/60 bg-secondary/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4 md:px-6">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-xs text-sm text-muted-foreground">Elegant, royal, feminine. Curated fashion for the modern Nigerian woman.</p>
        </div>
        <div>
          <h4 className="mb-3 font-display text-base font-semibold text-foreground">Shop</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/catalog" className="hover:text-primary">All Products</Link></li>
            <li><Link to="/catalog" className="hover:text-primary">Dresses</Link></li>
            <li><Link to="/catalog" className="hover:text-primary">Skirts</Link></li>
            <li><Link to="/catalog" className="hover:text-primary">Tops</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-display text-base font-semibold text-foreground">Account</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/account/login" className="hover:text-primary">Login</Link></li>
            <li><Link to="/account/signup" className="hover:text-primary">Sign Up</Link></li>
            <li><Link to="/account/orders" className="hover:text-primary">Order History</Link></li>
            <li><Link to="/cart" className="hover:text-primary">Cart</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-display text-base font-semibold text-foreground">Contact</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><Phone className="mt-0.5 h-4 w-4 text-primary" /> +234 800 000 0000</li>
            <li className="flex items-start gap-2"><Mail className="mt-0.5 h-4 w-4 text-primary" /> hello@jodamid.com</li>
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 text-primary" /> 12 Awolowo Road, Ikoyi, Lagos</li>
          </ul>
          <div className="mt-4 flex gap-3">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground transition hover:bg-accent"><Instagram className="h-4 w-4" /></a>
            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground transition hover:bg-accent">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19.6 6.3c-1.5-.3-2.7-1.5-2.9-3h-3v12.2c0 1.5-1.2 2.7-2.7 2.7-1.5 0-2.7-1.2-2.7-2.7s1.2-2.7 2.7-2.7c.3 0 .6 0 .9.2v-3.1c-.3 0-.6-.1-.9-.1-3.2 0-5.8 2.6-5.8 5.8s2.6 5.8 5.8 5.8 5.8-2.6 5.8-5.8V9.7c1.2.8 2.6 1.3 4.1 1.3V7.9c-.5 0-1-.4-1.3-.6z" /></svg>
            </a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-9 w-9 place-items-center rounded-full bg-[color:var(--whatsapp)] text-white transition hover:opacity-90">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.2-1.7-.9-2-1s-.5-.1-.7.2-.8 1-1 1.2-.4.2-.7 0c-1.8-.9-3-1.7-4.2-3.7-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.6s-.7-1.7-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.6.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.4zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.3c1.4.8 3 1.3 4.8 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2z" /></svg>
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border/60 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} JODAMID. All rights reserved. Made with 💜 in Lagos, Nigeria.
      </div>
    </footer>
  );
}
