"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Apple, Cookie, Instagram, Milk, Phone, ShieldCheck, Wallet, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="largeSizeMediumTitles"
        background="aurora"
        cardStyle="gradient-mesh"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Shop",
          id: "products",
        },
        {
          name: "Offers",
          id: "offers",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Laxmi Store"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "plain",
      }}
      title="Your Trusted Neighborhood Grocery Store in Govindpuri"
      description="Premium organic produce and daily essentials delivered to your doorstep in minutes. Experience the local grocery shopping reimagined."
      buttons={[
        {
          text: "Order on WhatsApp",
          href: "https://wa.me/919999999999",
        },
        {
          text: "Browse Products",
          href: "#products",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/fruit-stand-background_23-2147960255.jpg?_wi=1",
          imageAlt: "Grocery hero scene",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-shopping-vegetables_23-2149160661.jpg",
          imageAlt: "Grocery hero scene",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-ripe-delicious-vegetables_23-2149082596.jpg",
          imageAlt: "Grocery hero scene",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-fruits-vegetables-shopping-bag-supermarket_169016-19948.jpg",
          imageAlt: "Grocery hero scene",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/buying-fresh-onion_1098-19414.jpg",
          imageAlt: "Grocery hero scene",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/farm-harvest-baskets_23-2149211787.jpg",
          imageAlt: "Grocery hero scene",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={false}
      title="Why Govindpuri Chooses Laxmi Store"
      metrics={[
        {
          icon: Zap,
          label: "Fast Delivery",
          value: "15 min",
        },
        {
          icon: ShieldCheck,
          label: "Trusted Quality",
          value: "100%",
        },
        {
          icon: Wallet,
          label: "Affordable",
          value: "Daily",
        },
      ]}
      metricsAnimation="blur-reveal"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBento
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Fresh Produce",
          description: "Vegetables & Fruits",
          bentoComponent: "reveal-icon",
          icon: Apple,
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-delicious-vegetables-market_23-2149050782.jpg",
          imageAlt: "High angle delicious vegetables in market",
        },
        {
          title: "Dairy & Milk",
          description: "Fresh & Chilled",
          bentoComponent: "reveal-icon",
          icon: Milk,
          imageSrc: "http://img.b2bpic.net/free-photo/fruit-stand-background_23-2147960255.jpg?_wi=2",
          imageAlt: "High angle delicious vegetables in market",
        },
        {
          title: "Snacks & Drinks",
          description: "Biscuits & Soda",
          bentoComponent: "reveal-icon",
          icon: Cookie,
          imageSrc: "http://img.b2bpic.net/free-photo/stashed-flour-used-cooking_23-2149517180.jpg?_wi=1",
          imageAlt: "High angle delicious vegetables in market",
        },
      ]}
      title="Shop by Category"
      description="All your daily needs just a click away."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Premium Atta",
          price: "₹450",
          imageSrc: "http://img.b2bpic.net/free-photo/stashed-flour-used-cooking_23-2149517180.jpg?_wi=2",
        },
        {
          id: "2",
          name: "Fresh Milk (1L)",
          price: "₹65",
          imageSrc: "http://img.b2bpic.net/free-photo/circular-frame-with-dairy-products_23-2148601701.jpg",
        },
        {
          id: "3",
          name: "Basmati Rice (5kg)",
          price: "₹550",
          imageSrc: "http://img.b2bpic.net/free-photo/product-branding-packaging_23-2150965870.jpg",
        },
        {
          id: "4",
          name: "Biscuits Pack",
          price: "₹30",
          imageSrc: "http://img.b2bpic.net/free-photo/lifestyle-scene-from-ordinary-mall-america_23-2151564176.jpg",
        },
        {
          id: "5",
          name: "Bath Soap",
          price: "₹45",
          imageSrc: "http://img.b2bpic.net/free-photo/spa-composition-with-body-care-items-colored-wall_169016-5813.jpg",
        },
        {
          id: "6",
          name: "Cold Drink (2L)",
          price: "₹95",
          imageSrc: "http://img.b2bpic.net/free-photo/glasses-with-various-colorful-cocktails_23-2148196080.jpg",
        },
      ]}
      title="Featured Essentials"
      description="Stock up on the everyday essentials you love."
    />
  </div>

  <div id="offers" data-section="offers">
      <PricingCardEight
      animationType="scale-rotate"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "combo1",
          badge: "Combo 1",
          price: "₹120",
          subtitle: "Breakfast Pack",
          features: [
            "Milk",
            "Bread",
            "Butter",
          ],
          buttons: [
            {
              text: "Buy Now",
              href: "#",
            },
          ],
        },
        {
          id: "combo2",
          badge: "Combo 2",
          price: "₹250",
          subtitle: "Family Grocery",
          features: [
            "Atta",
            "Rice",
            "Oil",
          ],
          buttons: [
            {
              text: "Buy Now",
              href: "#",
            },
          ],
        },
        {
          id: "combo3",
          badge: "Combo 3",
          price: "₹150",
          subtitle: "Snack Time",
          features: [
            "Biscuits",
            "Tea",
            "Chips",
          ],
          buttons: [
            {
              text: "Buy Now",
              href: "#",
            },
          ],
        },
      ]}
      title="Today's Combo Offers"
      description="Save more with our daily bundle discounts."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Rahul Verma",
          handle: "@rahul_v",
          testimonial: "Fastest delivery in Kalkaji!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-holding-smartphone_23-2149461756.jpg",
        },
        {
          id: "t2",
          name: "Priya Sharma",
          handle: "@priya_s",
          testimonial: "Fresh veggies every morning.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-woman-holding-pallet-with-vegetables_23-2147700707.jpg",
        },
        {
          id: "t3",
          name: "Amit Kumar",
          handle: "@amit_k",
          testimonial: "Great deals and polite staff.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/redhead-woman-holding-yellow-shopping-bag_23-2148339164.jpg",
        },
        {
          id: "t4",
          name: "Suman Gupta",
          handle: "@suman_g",
          testimonial: "Very convenient for daily needs.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-smiley-senior-people-outdoors_23-2149455011.jpg",
        },
        {
          id: "t5",
          name: "Neeraj Gupta",
          handle: "@neeraj_g",
          testimonial: "Always in stock!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-smiley-woman-with-headphones_23-2149461713.jpg",
        },
      ]}
      showRating={true}
      title="Loved by Govindpuri"
      description="See why our neighbors trust us daily."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Support"
      title="Need Help? Reach Out!"
      description="Have questions about deliveries? Contact us directly on WhatsApp."
      buttonText="Send Inquiry"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Laxmi Store"
      copyrightText="© 2025 Laxmi Store, Govindpuri"
      socialLinks={[
        {
          icon: Instagram,
          href: "#",
          ariaLabel: "Instagram",
        },
        {
          icon: Phone,
          href: "tel:+919999999999",
          ariaLabel: "Call us",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
