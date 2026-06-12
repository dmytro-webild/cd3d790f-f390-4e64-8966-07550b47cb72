"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import { Sparkles, Zap, ArrowRight, Award, Shield, MessageSquare, Star } from 'lucide-react';

const assetMap = [
  {"id":"hero-main-display","url":"http://img.b2bpic.net/free-photo/top-photo-camera-laptop-wooden-background_482257-35224.jpg","alt":"futuristic tech device neon light"},
  {"id":"product-1","url":"http://img.b2bpic.net/free-photo/extreme-closeup-asian-sportswoman-checking-pulse-with-electronic-device_1098-18984.jpg","alt":"futuristic smartwatch premium design"},
  {"id":"product-2","url":"http://img.b2bpic.net/free-photo/headphones-stereo-equipment-single-object-technology-generated-by-ai_188544-10146.jpg","alt":"noise canceling headphones studio shot"},
  {"id":"product-3","url":"http://img.b2bpic.net/free-photo/high-angle-smart-speaker-home_23-2150171766.jpg","alt":"portable bluetooth speaker rugged design"},
  {"id":"product-4","url":"http://img.b2bpic.net/free-photo/view-3d-video-games-device_23-2151005852.jpg","alt":"next gen gaming controller rgb"},
  {"id":"product-5","url":"http://img.b2bpic.net/free-photo/smart-home-automation-futuristic-robot-kitchen_23-2152000898.jpg","alt":"robot vacuum cleaner smart home"},
  {"id":"product-6","url":"http://img.b2bpic.net/free-photo/modern-drone-flying-rocky-seacoast_657883-108.jpg","alt":"compact camera drone foldable design"},
  {"id":"feature-1","url":"http://img.b2bpic.net/free-photo/digital-training-innovation-concept-with-futuristic-interface-screens_1134-352.jpg","alt":"holographic UI design futuristic"},
  {"id":"feature-2","url":"http://img.b2bpic.net/free-photo/identification-scanning-system_53876-89015.jpg","alt":"biometric security scanner technology"},
  {"id":"feature-3","url":"http://img.b2bpic.net/free-photo/minimalist-tech-setup-with-smartwatch_58702-17216.jpg","alt":"wireless charging pad neon purple"},
  {"id":"feature-4","url":"http://img.b2bpic.net/free-photo/augmented-reality-engineer-examining-holographic-machine_23-2152006121.jpg","alt":"smart home ecosystem interconnected devices"},
  {"id":"about-image","url":"http://img.b2bpic.net/free-photo/macro-type-c-connector-neon-light-usb-c-plug_169016-71405.jpg","alt":"modern tech workshop design studio"}
];

const resolveAsset = (assetId) => {
  const asset = assetMap.find(a => a.id === assetId.replace('asset://', ''));
  return asset ? asset.url : '';
};

const resolveAltText = (assetId) => {
  const asset = assetMap.find(a => a.id === assetId.replace('asset://', ''));
  return asset ? asset.alt : 'Image description';
};

export default function HomePage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="mediumLargeSizeMediumTitles"
      background="none"
      cardStyle="layered-gradient"
      primaryButtonStyle="double-inset"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered 
          brandName="Playbook Studios" 
          navItems={[
            {"name":"Home","id":"/"},
            {"name":"Products","id":"/products"},
            {"name":"Categories","id":"/categories"},
            {"name":"About","id":"/about"},
            {"name":"Contact","id":"/contact"},
            {"name":"Login","id":"/login"},
            {"name":"Cart","id":"/cart"}
          ]} 
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroLogoBillboard 
          logoText="Playbook Studios" 
          description="Discover cutting-edge tech gadgets designed to elevate your digital lifestyle. Innovation at your fingertips." 
          buttons={[
            {"text":"Explore Products","href":"/products"},
            {"text":"Learn More","href":"/about"}
          ]} 
          buttonAnimation="slide-up" 
          background={{"variant":"sparkles-gradient"}} 
          imageSrc={resolveAsset('http://img.b2bpic.net/free-photo/top-photo-camera-laptop-wooden-background_482257-35224.jpg')} 
          imageAlt={resolveAltText('http://img.b2bpic.net/free-photo/top-photo-camera-laptop-wooden-background_482257-35224.jpg')} 
          mediaAnimation="blur-reveal" 
          useInvertedBackground={false} 
          ariaLabel="Hero section showcasing Playbook Studios" 
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardThree 
          title="Featured Tech & Trending Gadgets" 
          description="Explore the latest innovations and most popular devices curated for the modern enthusiast." 
          tag="Innovate" 
          tagIcon={Sparkles} 
          animationType="slide-up" 
          gridVariant="bento-grid" 
          textboxLayout="default" 
          useInvertedBackground={true} 
          products={[
            {"id":"smartwatch-pro","name":"Zenith Smartwatch Pro","price":"$299.00","imageSrc":resolveAsset('http://img.b2bpic.net/free-photo/extreme-closeup-asian-sportswoman-checking-pulse-with-electronic-device_1098-18984.jpg'),"imageAlt":resolveAltText('http://img.b2bpic.net/free-photo/extreme-closeup-asian-sportswoman-checking-pulse-with-electronic-device_1098-18984.jpg'),"rating":5},
            {"id":"auralux-headphones","name":"Auralux Noise-Canceling Headphones","price":"$349.00","imageSrc":resolveAsset('http://img.b2bpic.net/free-photo/headphones-stereo-equipment-single-object-technology-generated-by-ai_188544-10146.jpg'),"imageAlt":resolveAltText('http://img.b2bpic.net/free-photo/headphones-stereo-equipment-single-object-technology-generated-by-ai_188544-10146.jpg'),"rating":4},
            {"id":"pulse-speaker","name":"Pulse Portable Bluetooth Speaker","price":"$129.00","imageSrc":resolveAsset('http://img.b2bpic.net/free-photo/high-angle-smart-speaker-home_23-2150171766.jpg'),"imageAlt":resolveAltText('http://img.b2bpic.net/free-photo/high-angle-smart-speaker-home_23-2150171766.jpg'),"rating":5},
            {"id":"phantom-controller","name":"Phantom Gaming Controller","price":"$79.00","imageSrc":resolveAsset('http://img.b2bpic.net/free-photo/view-3d-video-games-device_23-2151005852.jpg'),"imageAlt":resolveAltText('http://img.b2bpic.net/free-photo/view-3d-video-games-device_23-2151005852.jpg'),"rating":4},
            {"id":"cleanbot-robo","name":"CleanBot Robotic Vacuum","price":"$499.00","imageSrc":resolveAsset('http://img.b2bpic.net/free-photo/smart-home-automation-futuristic-robot-kitchen_23-2152000898.jpg'),"imageAlt":resolveAltText('http://img.b2bpic.net/free-photo/smart-home-automation-futuristic-robot-kitchen_23-2152000898.jpg'),"rating":5},
            {"id":"skymaster-drone","name":"SkyMaster Mini Drone","price":"$229.00","imageSrc":resolveAsset('http://img.b2bpic.net/free-photo/modern-drone-flying-rocky-seacoast_657883-108.jpg'),"imageAlt":resolveAltText('http://img.b2bpic.net/free-photo/modern-drone-flying-rocky-seacoast_657883-108.jpg'),"rating":4}
          ]} 
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTwentySix 
          title="Innovate. Connect. Experience." 
          description="At Playbook Studios, we merge cutting-edge technology with intuitive design to redefine your everyday interactions." 
          tag="Our Vision" 
          tagIcon={Zap} 
          textboxLayout="default" 
          useInvertedBackground={false} 
          features={[
            {"title":"Intuitive Interfacing","description":"Seamlessly interact with your devices through advanced haptic feedback and responsive controls.","imageSrc":resolveAsset('http://img.b2bpic.net/free-photo/digital-training-innovation-concept-with-futuristic-interface-screens_1134-352.jpg'),"imageAlt":resolveAltText('http://img.b2bpic.net/free-photo/digital-training-innovation-concept-with-futuristic-interface-screens_1134-352.jpg'),"buttonIcon":ArrowRight},
            {"title":"Seamless Security","description":"Protect your data and privacy with state-of-the-art biometric authentication and encryption.","imageSrc":resolveAsset('http://img.b2bpic.net/free-photo/identification-scanning-system_53876-89015.jpg'),"imageAlt":resolveAltText('http://img.b2bpic.net/free-photo/identification-scanning-system_53876-89015.jpg'),"buttonIcon":ArrowRight},
            {"title":"Effortless Power","description":"Experience next-generation wireless charging and long-lasting battery life across all your gadgets.","imageSrc":resolveAsset('http://img.b2bpic.net/free-photo/minimalist-tech-setup-with-smartwatch_58702-17216.jpg'),"imageAlt":resolveAltText('http://img.b2bpic.net/free-photo/minimalist-tech-setup-with-smartwatch_58702-17216.jpg'),"buttonIcon":ArrowRight},
            {"title":"Intelligent Ecosystem","description":"Build a cohesive smart environment where all your devices communicate and automate tasks.","imageSrc":resolveAsset('http://img.b2bpic.net/free-photo/augmented-reality-engineer-examining-holographic-machine_23-2152006121.jpg'),"imageAlt":resolveAltText('http://img.b2bpic.net/free-photo/augmented-reality-engineer-examining-holographic-machine_23-2152006121.jpg'),"buttonIcon":ArrowRight}
          ]} 
        />
      </div>

      <div id="about-short" data-section="about-short">
        <TestimonialAboutCard 
          tag="About Us" 
          tagIcon={Star} 
          title="Crafting the Future of Tech" 
          description="Playbook Studios is dedicated to pushing the boundaries of technology, creating gadgets that are not just smart, but elegantly intuitive. Our passion for innovation drives us to deliver exceptional experiences." 
          subdescription="We believe in a future where technology enhances life seamlessly, without complexity. Join us on this journey of discovery and transformation." 
          icon={Award} 
          imageSrc={resolveAsset('http://img.b2bpic.net/free-photo/macro-type-c-connector-neon-light-usb-c-plug_169016-71405.jpg')} 
          imageAlt={resolveAltText('http://img.b2bpic.net/free-photo/macro-type-c-connector-neon-light-usb-c-plug_169016-71405.jpg')} 
          mediaAnimation="slide-up" 
          useInvertedBackground={true} 
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne 
          title="Trusted by Leading Innovators" 
          description="Our products are chosen and celebrated by the most forward-thinking companies in the tech industry." 
          tag="Partners" 
          tagIcon={Shield} 
          textboxLayout="default" 
          useInvertedBackground={false} 
          names={["Tech Innovators Inc.","Future Systems Corp.","Digital Dynamics LLC","Quantum Leap Solutions","Global AI Nexus","Cybernetic Ventures","Opti-Tech Innovations"]} 
          speed={40} 
        />
      </div>

      <div id="contact-cta" data-section="contact-cta">
        <ContactCTA 
          tag="Join Us" 
          tagIcon={MessageSquare} 
          title="Ready to Experience the Next Level?" 
          description="Join the Playbook Studios community and be the first to know about new releases, exclusive offers, and tech insights." 
          buttons={[
            {"text":"Sign Up Now","href":"/register"},
            {"text":"Contact Support","href":"/contact"}
          ]} 
          buttonAnimation="opacity" 
          background={{"variant":"sparkles-gradient"}} 
          useInvertedBackground={true} 
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal 
          logoText="Playbook Studios" 
          leftLink={{"text":"Privacy Policy","href":"#"}} 
          rightLink={{"text":"Terms of Service","href":"#"}} 
          useInvertedBackground={false} 
        />
      </div>
    </ThemeProvider>
  );
}