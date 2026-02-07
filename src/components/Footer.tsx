import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[hsl(var(--footer-background))] text-[hsl(var(--footer-foreground))] mt-16">
      {/* Newsletter */}
      <div className="border-b border-[hsl(var(--footer-muted)/0.2)]">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-medium mb-1">BE THE FIRST TO KNOW</h3>
              <p className="text-xs text-[hsl(var(--footer-muted))]">
                Sign up for updates from metta muse.
              </p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <Input
                type="email"
                placeholder="Enter your e-mail..."
                className="bg-transparent border-[hsl(var(--footer-muted)/0.5)] text-[hsl(var(--footer-foreground))] placeholder:text-[hsl(var(--footer-muted))] text-xs w-64"
              />
              <Button variant="outline" className="border-[hsl(var(--footer-foreground))] text-[hsl(var(--footer-foreground))] bg-transparent hover:bg-[hsl(var(--footer-foreground))] hover:text-[hsl(var(--footer-background))] text-xs">
                SUBSCRIBE
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Contact Us */}
          <div>
            <h4 className="footer-heading">CONTACT US</h4>
            <div className="space-y-2">
              <p className="footer-link">+44 221 133 5360</p>
              <p className="footer-link">customercare@mettamuse.com</p>
            </div>
            <h4 className="footer-heading mt-8">CURRENCY</h4>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-[hsl(var(--footer-foreground))] flex items-center justify-center">
                <span className="text-[8px] text-[hsl(var(--footer-background))]">$</span>
              </div>
              <span className="text-xs">USD</span>
            </div>
          </div>

          {/* metta muse */}
          <div>
            <h4 className="footer-heading">METTA MUSE</h4>
            <div className="space-y-2">
              <p className="footer-link">About Us</p>
              <p className="footer-link">Stories</p>
              <p className="footer-link">Artisans</p>
              <p className="footer-link">Boutiques</p>
              <p className="footer-link">Contact Us</p>
              <p className="footer-link">EU Compliances Docs</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="footer-heading">QUICK LINKS</h4>
            <div className="space-y-2">
              <p className="footer-link">Orders & Shipping</p>
              <p className="footer-link">Join/Login as a Seller</p>
              <p className="footer-link">Payment & Pricing</p>
              <p className="footer-link">Return & Refunds</p>
              <p className="footer-link">FAQs</p>
              <p className="footer-link">Privacy Policy</p>
              <p className="footer-link">Terms & Conditions</p>
            </div>
          </div>

          {/* Follow Us */}
          <div>
            <h4 className="footer-heading">FOLLOW US</h4>
            <div className="flex gap-3 mb-8">
              <div className="w-8 h-8 border border-[hsl(var(--footer-muted)/0.5)] rounded-full flex items-center justify-center hover:border-[hsl(var(--footer-foreground))] transition-colors cursor-pointer">
                <Instagram className="w-4 h-4" />
              </div>
              <div className="w-8 h-8 border border-[hsl(var(--footer-muted)/0.5)] rounded-full flex items-center justify-center hover:border-[hsl(var(--footer-foreground))] transition-colors cursor-pointer">
                <Facebook className="w-4 h-4" />
              </div>
            </div>

            <h4 className="footer-heading">METTA MUSE ACCEPTS</h4>
            <div className="flex flex-wrap gap-2">
              <div className="bg-[hsl(var(--footer-foreground))] text-[hsl(var(--footer-background))] px-2 py-1 text-[10px] font-medium">
                G Pay
              </div>
              <div className="bg-[hsl(var(--footer-foreground))] text-[hsl(var(--footer-background))] px-2 py-1 text-[10px] font-medium">
                Mastercard
              </div>
              <div className="bg-[hsl(var(--footer-foreground))] text-[hsl(var(--footer-background))] px-2 py-1 text-[10px] font-medium">
                PayPal
              </div>
              <div className="bg-[hsl(var(--footer-foreground))] text-[hsl(var(--footer-background))] px-2 py-1 text-[10px] font-medium">
                Amex
              </div>
              <div className="bg-[hsl(var(--footer-foreground))] text-[hsl(var(--footer-background))] px-2 py-1 text-[10px] font-medium">
                Apple Pay
              </div>
              <div className="bg-[hsl(var(--footer-foreground))] text-[hsl(var(--footer-background))] px-2 py-1 text-[10px] font-medium">
                Shop Pay
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-[hsl(var(--footer-muted)/0.2)]">
        <div className="container mx-auto px-4 py-4">
          <p className="text-xs text-[hsl(var(--footer-muted))] text-center">
            Copyright © 2023 mettamuse. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
