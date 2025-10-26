"use client"

import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import TextAbout from '@/components/sections/about/TextAbout';
import FeatureCardTwo from '@/components/sections/feature/FeatureCardTwo';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import { ThemeProvider } from "@/providers/ThemeProvider";
import { Bed, Building, Calendar, Crown, Gift, Heart, Home, Sparkles, Star, Trees } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="slide-background"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          navItems={[
            { name: "About", id: "about" },
            { name: "Rooms", id: "feature" },
            { name: "Amenities", id: "product" },
            { name: "Reviews", id: "testimonial" }
          ]}
          brandName="Grand Palace Hotel"
          button={{
            text: "Book Now",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Experience Luxury Beyond Compare"
          description="Indulge in world-class hospitality at Grand Palace Hotel, where elegance meets exceptional service"
          tag="5-Star Luxury"
          tagIcon={Crown}
          buttons={[
            {
              text: "Book Your Stay",
              href: "contact"
            },
            {
              text: "Explore Rooms",
              href: "feature"
            }
          ]}
          imageSrc="https://images.pexels.com/photos/189295/pexels-photo-189295.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Luxury hotel lobby with elegant interior design"
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          title="We create unforgettable experiences through timeless elegance, personalized service, and attention to every detail that makes your stay extraordinary"
          buttons={[
            {
              text: "Our Story",
              href: "about"
            },
            {
              text: "Contact Us",
              href: "contact"
            }
          ]}
        />
      </div>

      <div id="feature" data-section="feature">
        <FeatureCardTwo
          title="Luxury Accommodations"
          description="Discover our collection of elegantly appointed rooms and suites"
          tag="Premium Rooms"
          tagIcon={Bed}
          features={[
            {
              title: "Presidential Suite",
              description: "Our crown jewel featuring panoramic city views, private terrace, and butler service",
              icon: Crown
            },
            {
              title: "Executive Room",
              description: "Sophisticated comfort with premium amenities and business center access",
              icon: Building
            },
            {
              title: "Deluxe Suite",
              description: "Spacious elegance with separate living area and marble bathroom",
              icon: Home
            },
            {
              title: "Garden View Room",
              description: "Tranquil retreat overlooking our beautifully landscaped gardens",
              icon: Trees
            }
          ]}
        />
      </div>

      <div id="product" data-section="product">
        <ProductCardOne
          title="Premium Amenities"
          description="Exceptional facilities designed for your comfort and enjoyment"
          tag="World-Class"
          tagIcon={Sparkles}
          products={[
            {
              id: "spa",
              name: "Wellness Spa",
              price: "Premium",
              imageSrc: "https://images.pexels.com/photos/6957079/pexels-photo-6957079.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Luxury spa wellness center"
            },
            {
              id: "dining",
              name: "Fine Dining",
              price: "Michelin Star",
              imageSrc: "https://images.pexels.com/photos/27626759/pexels-photo-27626759.png?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Fine dining restaurant"
            },
            {
              id: "suite",
              name: "Executive Lounge",
              price: "Exclusive",
              imageSrc: "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Executive lounge suite"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardOne
          title="Guest Experiences"
          description="Hear what our distinguished guests say about their stay"
          tag="Reviews"
          tagIcon={Star}
          testimonials={[
            {
              id: "1",
              name: "Victoria Hamilton",
              role: "CEO",
              company: "Hamilton Industries",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/789822/pexels-photo-789822.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Victoria Hamilton portrait"
            },
            {
              id: "2",
              name: "James Morrison",
              role: "Ambassador",
              company: "Morrison Foundation",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/34389929/pexels-photo-34389929.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "James Morrison portrait"
            },
            {
              id: "3",
              name: "Isabella Chen",
              role: "Director",
              company: "Chen Enterprises",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/7205899/pexels-photo-7205899.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Isabella Chen portrait"
            },
            {
              id: "4",
              name: "Alexander Reed",
              role: "Chairman",
              company: "Reed Capital",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/789822/pexels-photo-789822.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Alexander Reed portrait"
            }
          ]}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardTwo
          title="Accommodation Packages"
          description="Choose the perfect package for your luxury getaway"
          tag="Special Offers"
          tagIcon={Gift}
          plans={[
            {
              id: "classic",
              badge: "Popular Choice",
              badgeIcon: Heart,
              price: "From $450/night",
              subtitle: "Perfect for romantic getaways",
              buttons: [
                {
                  text: "Book Now",
                  href: "contact"
                },
                {
                  text: "View Details",
                  href: "feature"
                }
              ],
              features: [
                "Deluxe Room with city view",
                "Complimentary breakfast",
                "WiFi access",
                "24/7 concierge service",
                "Access to fitness center"
              ]
            },
            {
              id: "premium",
              badge: "Best Value",
              badgeIcon: Crown,
              price: "From $750/night",
              subtitle: "Ultimate luxury experience",
              buttons: [
                {
                  text: "Reserve Suite",
                  href: "contact"
                },
                {
                  text: "Learn More",
                  href: "about"
                }
              ],
              features: [
                "Executive Suite with terrace",
                "Butler service",
                "Spa treatment included",
                "Fine dining reservations",
                "Airport transfers",
                "Premium amenities"
              ]
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Reservations"
          tagIcon={Calendar}
          title="Ready to Experience Luxury?"
          description="Contact our reservations team to book your perfect stay at Grand Palace Hotel"
          inputPlaceholder="Enter your email"
          buttonText="Book Now"
          termsText="By contacting us, you agree to our privacy policy and terms of service."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
            {
              title: "Hotel",
              items: [
                { label: "About Us", href: "about" },
                { label: "Rooms & Suites", href: "feature" },
                { label: "Amenities", href: "product" },
                { label: "Reviews", href: "testimonial" }
              ]
            },
            {
              title: "Services",
              items: [
                { label: "Reservations", href: "contact" },
                { label: "Concierge", href: "contact" },
                { label: "Spa Booking", href: "product" },
                { label: "Events", href: "contact" }
              ]
            },
            {
              title: "Contact",
              items: [
                { label: "Location", href: "contact" },
                { label: "Phone", href: "contact" },
                { label: "Email", href: "contact" }
              ]
            }
          ]}
          copyrightText="© 2025 Grand Palace Hotel. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}