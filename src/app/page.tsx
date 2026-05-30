"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { Award, Briefcase, Building, Gauge, Home, LeafyGreen, Sparkles, Star, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="mediumSizeLargeTitles"
        background="none"
        cardStyle="outline"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="glass"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Packages",
          id: "#packages",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      button={{
        text: "Get a Free Quote",
        href: "#contact",
      }}
      brandName="Bright Housekeeping Services"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogo
      logoText="Bright Housekeeping Services"
      description="Experience the difference with our professional cleaning. We bring sparkle and shine to every corner of your home, so you can enjoy a cleaner, healthier space without the hassle."
      buttons={[
        {
          text: "Get a Free Quote",
          href: "#contact",
        },
        {
          text: "Our Services",
          href: "#services",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/young-adult-moving-into-new-home_23-2149199032.jpg"
      imageAlt="Sparkling clean modern living room"
      showDimOverlay={true}
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={true}
      title="Committed to Excellence, Every Clean"
      metrics={[
        {
          icon: Gauge,
          label: "Years of Experience",
          value: "10+",
        },
        {
          icon: Users,
          label: "Satisfied Clients",
          value: "5000+",
        },
        {
          icon: Sparkles,
          label: "Professional Staff",
          value: "Certified",
        },
      ]}
      metricsAnimation="entrance-slide"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureBorderGlow
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          icon: Home,
          title: "Standard Cleaning",
          description: "Regular upkeep for a consistently tidy home.",
        },
        {
          icon: LeafyGreen,
          title: "Deep Cleaning",
          description: "Thorough sanitization for a truly spotless space.",
        },
        {
          icon: Home,
          title: "Move-In/Out Cleaning",
          description: "Seamless transitions with pristine properties.",
        },
        {
          icon: Building,
          title: "Post-Construction Clean",
          description: "Dust and debris removed, ready for occupancy.",
        },
        {
          icon: Briefcase,
          title: "Commercial Cleaning",
          description: "Maintain a professional, clean business environment.",
        },
        {
          icon: Sparkles,
          title: "Custom Cleaning Plans",
          description: "Tailored services to fit your unique schedule and needs.",
        },
      ]}
      title="Our Signature Cleaning Services"
      description="From routine tidy-ups to deep cleans, we offer a comprehensive range of services tailored to your needs."
    />
  </div>

  <div id="packages" data-section="packages">
      <ProductCardOne
      textboxLayout="default"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={true}
      products={[
        {
          id: "1",
          name: "Home Delight",
          price: "Starting at $120",
          imageSrc: "http://img.b2bpic.net/free-photo/adorable-girl-doing-yoga-home_23-2149106268.jpg",
          imageAlt: "Clean kitchen with fresh produce",
        },
        {
          id: "2",
          name: "Deep Shine",
          price: "Starting at $180",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-roommates-together-home_23-2149358498.jpg",
          imageAlt: "Sparkling clean bathroom with white tiles",
        },
        {
          id: "3",
          name: "Office Sparkle",
          price: "Starting at $150",
          imageSrc: "http://img.b2bpic.net/free-photo/professional-cleaning-service-person-cleaning-office_23-2150520627.jpg",
          imageAlt: "Clean modern office space",
        },
        {
          id: "4",
          name: "Eco-Friendly Clean",
          price: "Starting at $140",
          imageSrc: "http://img.b2bpic.net/free-photo/young-female-with-facemask-looking-mop-white-wall_114579-49496.jpg",
          imageAlt: "Eco-friendly cleaning products on a counter",
        },
        {
          id: "5",
          name: "Post-Event Tidy",
          price: "Starting at $200",
          imageSrc: "http://img.b2bpic.net/free-photo/teenager-having-hangover-ritual_23-2150960371.jpg",
          imageAlt: "Clean living room after an event",
        },
        {
          id: "6",
          name: "Window Wash Deluxe",
          price: "Starting at $90",
          imageSrc: "http://img.b2bpic.net/free-photo/man-cleaning-his-home_23-2148112394.jpg",
          imageAlt: "Clean window with a clear view outside",
        },
      ]}
      title="Tailored Cleaning Packages"
      description="Find the perfect cleaning solution for your home or business, designed for your convenience and peace of mind."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardThree
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          name: "Standard Clean",
          price: "$120",
          badge: "Value",
          badgeIcon: Sparkles,
          features: [
            "Vacuum & Mop Floors",
            "Dust All Surfaces",
            "Kitchen Wipedown",
            "Bathroom Sanitization",
          ],
          buttons: [
            {
              text: "Book Standard",
              href: "#contact",
            },
          ],
        },
        {
          id: "premium",
          name: "Deep Clean",
          price: "$180",
          badge: "Popular",
          badgeIcon: Star,
          features: [
            "Includes Standard Clean",
            "Grout Scrubbing",
            "Appliance Exterior",
            "Baseboard Wiping",
            "Window Interior",
          ],
          buttons: [
            {
              text: "Book Deep Clean",
              href: "#contact",
            },
          ],
        },
        {
          id: "elite",
          name: "Premium Plan",
          price: "Custom Quote",
          badge: "Best Value",
          badgeIcon: Award,
          features: [
            "Includes Deep Clean",
            "Carpet Shampooing",
            "Wall Spot Cleaning",
            "Oven Interior Cleaning",
            "Custom Requests",
          ],
          buttons: [
            {
              text: "Request Quote",
              href: "#contact",
            },
          ],
        },
      ]}
      title="Flexible Pricing for Every Need"
      description="Choose from our transparent and affordable cleaning plans, designed to fit your budget and lifestyle."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          date: "May 2024",
          title: "Absolutely Sparkling!",
          quote: "Bright Housekeeping Services transformed my home! They paid attention to every detail, leaving my house spotless and smelling fresh. I couldn't be happier with the results and will definitely be a repeat customer.",
          tag: "Residential",
          avatarSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-beautiful-young-redhead-woman-with-charming-smile-healthy-clean-skin_273609-9036.jpg",
          avatarAlt: "Sarah J.",
          imageSrc: "http://img.b2bpic.net/free-photo/decorative-items-cozy-home-interior-wicker-straw-large-bag-decorative-elements_169016-4343.jpg",
          imageAlt: "Clean modern kitchen",
        },
        {
          id: "2",
          name: "Michael T.",
          date: "April 2024",
          title: "Professional and Efficient",
          quote: "Our office has never looked better. The team from Bright Housekeeping Services is incredibly professional, efficient, and thorough. They work around our schedule, ensuring minimal disruption. Highly recommend for commercial cleaning!",
          tag: "Commercial",
          avatarSrc: "http://img.b2bpic.net/free-photo/young-handsome-man-with-curly-dark-hair-blowing-his-cheeks_273609-14064.jpg",
          avatarAlt: "Michael T.",
          imageSrc: "http://img.b2bpic.net/free-photo/bathroom_74190-5753.jpg",
          imageAlt: "Clean white bathroom",
        },
        {
          id: "3",
          name: "Emily R.",
          date: "March 2024",
          title: "Peace of Mind",
          quote: "Coming home to a perfectly clean house is the best feeling. Bright Housekeeping gives me peace of mind knowing my home is in expert hands. Their deep cleaning service is unmatched!",
          tag: "Residential",
          avatarSrc: "http://img.b2bpic.net/free-vector/user-with-pie-chart_78370-7032.jpg",
          avatarAlt: "Emily R.",
          imageSrc: "http://img.b2bpic.net/free-photo/adorable-cute-young-pregnant-woman-posing_344912-350.jpg",
          imageAlt: "Clean cozy bedroom",
        },
        {
          id: "4",
          name: "David L.",
          date: "February 2024",
          title: "Exceptional Service!",
          quote: "I used their move-out cleaning service, and they did an outstanding job. The place was immaculate, helping me get my full deposit back. Fantastic service from start to finish.",
          tag: "Move-Out",
          avatarSrc: "http://img.b2bpic.net/free-photo/young-blonde-woman-wearing-casual-blue-shirt-success-sign-doing-positive-gesture-with-hand-thumbs-up-smiling-happy-cheerful-expression-winner-gesture_839833-2022.jpg",
          avatarAlt: "David L.",
          imageSrc: "http://img.b2bpic.net/free-photo/wedding-hall-interior-design-photo-shooting_114579-2234.jpg",
          imageAlt: "Clean modern dining room",
        },
        {
          id: "5",
          name: "Jessica W.",
          date: "January 2024",
          title: "Reliable and Trustworthy",
          quote: "I've been using Bright Housekeeping for over a year now, and they are consistently reliable and trustworthy. It's wonderful to have a cleaning service I can always count on for quality work.",
          tag: "Long-term Client",
          avatarSrc: "http://img.b2bpic.net/free-photo/nervous-puzzled-woman-banker-bites-lips-worries_273609-45620.jpg",
          avatarAlt: "Jessica W.",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-modern-office-interior_1048-6615.jpg",
          imageAlt: "Clean organized home office",
        },
      ]}
      title="What Our Clients Say"
      description="Hear from happy homeowners and businesses who trust Bright Housekeeping Services for their cleaning needs."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "What areas do you serve?",
          content: "We proudly serve [Your City] and the surrounding areas. Please contact us to confirm service availability in your specific location.",
        },
        {
          id: "2",
          title: "Are your cleaners insured and bonded?",
          content: "Absolutely. All our cleaning professionals are fully insured and bonded, ensuring your peace of mind and protection during our services.",
        },
        {
          id: "3",
          title: "Do I need to provide cleaning supplies?",
          content: "No, we come fully equipped with all the necessary professional-grade cleaning supplies and equipment. If you have specific product preferences or allergies, please let us know in advance.",
        },
        {
          id: "4",
          title: "How do I book a service?",
          content: "Booking is easy! You can request a free quote through our website's contact form, or call us directly. We'll discuss your needs and schedule a convenient time.",
        },
        {
          id: "5",
          title: "What if I need to reschedule or cancel?",
          content: "We understand that plans can change. We request at least 24 hours' notice for any rescheduling or cancellations. Please refer to our Terms and Conditions for full details.",
        },
      ]}
      sideTitle="Your Questions, Answered"
      sideDescription="Find answers to frequently asked questions about our services, booking, and more."
      faqsAnimation="entrance-slide"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Residential Clients",
        "Local Businesses",
        "Property Managers",
        "Real Estate Agencies",
        "Small Offices",
        "Event Venues",
        "Healthcare Facilities",
      ]}
      title="Trusted by Homes and Businesses Across the Region"
      description="Our commitment to excellence has earned us the trust of countless satisfied clients."
      speed={30}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Contact Us"
      title="Get Your Free Cleaning Quote Today"
      description="Ready for a sparkling clean home or office? Contact us now to schedule your service or request a free estimate. We're here to help!"
      imageSrc="http://img.b2bpic.net/free-photo/professional-cleaning-service-people-working-together-office_23-2150520643.jpg"
      imageAlt="Professional cleaning team with supplies smiling"
      mediaAnimation="entrance-slide"
      mediaPosition="right"
      inputPlaceholder="Enter your email"
      buttonText="Request Quote"
      termsText="By clicking Request Quote, you agree to receive communications from Bright Housekeeping Services."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Bright Housekeeping Services"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
