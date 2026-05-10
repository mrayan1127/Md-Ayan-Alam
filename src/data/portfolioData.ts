import { 
  Globe, 
  Layout, 
  ShoppingCart, 
  Settings, 
  Zap, 
  Wrench,
  Mail,
  Phone,
  MapPin,
  CheckCircle2
} from 'lucide-react';

export const HERO_DATA = {
  greeting: "Hello, I’m",
  name: "Md Ayan Alam",
  title: "Professional WordPress Developer",
  description: "I build modern, fast, and fully responsive WordPress websites for businesses, brands, and personal projects with clean design and smooth performance.",
  image: "https://dev-commercial-roofing-three.pantheonsite.io/wp-content/uploads/2026/05/Gemini_Generated_Image_csel4gcsel4gcsel.png"
};

export const ABOUT_DATA = {
  smallTitle: "ABOUT ME",
  mainTitle: "I create powerful WordPress websites for modern businesses.",
  description: "I’m a passionate WordPress developer with 2+ years of experience in building professional and responsive websites. I specialize in business websites, landing pages, eCommerce stores, and custom WordPress solutions that are fast, secure, and user-friendly. Focus on performance, clean code, responsiveness, and business growth.",
  stats: [
    { label: "Years Experience", value: "2+" },
    { label: "Projects Completed", value: "20+" },
    { label: "Satisfied Clients", value: "15+" },
    { label: "Satisfaction", value: "100%" }
  ]
};

export const SERVICES = [
  {
    title: "WordPress Website Development",
    shortIntro: "I build professional, high-performing WordPress websites tailored to your business needs.",
    features: [
      "Custom Theme Development",
      "Responsive Design",
      "Professional Layout",
      "Content Upload",
      "Basic SEO"
    ],
    icon: Globe
  },
  {
    title: "Landing Page Development",
    shortIntro: "High-converting landing pages designed to turn visitors into customers with a focused call to action.",
    features: [
      "Strategic UI/UX Design",
      "Lead Generation Form",
      "Mobile Optimization",
      "Fast Loading Speed",
      "Branding Integration"
    ],
    icon: Layout
  },
  {
    title: "eCommerce Website Development",
    shortIntro: "Secure and scalable online stores equipped with everything you need to sell products online.",
    features: [
      "WooCommerce Integration",
      "Payment Gateway Setup",
      "Product Management",
      "Cart & Checkout Optimization",
      "Secure Transactions"
    ],
    icon: ShoppingCart
  },
  {
    title: "WordPress Theme Customization",
    shortIntro: "Transform any WordPress theme into a unique representation of your brand identity.",
    features: [
      "Color & Typography Adjustments",
      "Layout Modifications",
      "Plugin Integration",
      "Custom Header & Footer",
      "Brand Alignment"
    ],
    icon: Settings
  },
  {
    title: "WordPress Speed Optimization",
    shortIntro: "Accelerate your website to provide lightning-fast experiences and improve search engine rankings.",
    features: [
      "Image Compression",
      "Browser Caching",
      "Database Cleanup",
      "Gzip Compression",
      "CDN Setup"
    ],
    icon: Zap
  },
  {
    title: "WordPress Bug Fix & Maintenance",
    shortIntro: "Comprehensive support to ensure your website remains secure, updated, and error-free at all times.",
    features: [
      "Error Resolution",
      "Regular Backups",
      "Security Scans",
      "Plugin & Core Updates",
      "24/7 Monitoring"
    ],
    icon: Wrench
  }
];

export const PROJECTS = [
  {
    title: "Luxe Arabian Scents",
    description: "A luxury e-commerce platform for premium Arabian fragrances with an elegant product showcase and secure shopping experience.",
    url: "https://luxearabianscents.com/",
    image: "https://dev-commercial-roofing-three.pantheonsite.io/wp-content/uploads/2026/05/Luxearabianscents-Best-Lattafa-Perfume-05-11-2026_01_58_AM-scaled.png",
    category: "E-commerce"
  },
  {
    title: "Tawfiq Computer",
    description: "A professional computer and electronics retail website providing a comprehensive catalog for the local tech market.",
    url: "https://tawfiqcomputer.com/",
    image: "https://dev-commercial-roofing-three.pantheonsite.io/wp-content/uploads/2026/05/Tawfiq-Computer-05-11-2026_01_58_AM-scaled.png",
    category: "Business Retail"
  },
  {
    title: "SR Digital Agency",
    description: "A modern digital agency portal showcasing AI-powered creative solutions and strategic branding services.",
    url: "https://srdigitalagency.net/",
    image: "https://dev-commercial-roofing-three.pantheonsite.io/wp-content/uploads/2026/05/SR-Digital-Agency-–-Transforming-Ideas-into-Digital-Reality-–-Creative-Digital-AI-Solutions-for-Your-Business-05-11-2026_01_59_AM-scaled.png",
    category: "Agency Portfolio"
  },
  {
    title: "Hitech Power BD",
    description: "Professional industrial power engineering website highlighting technical expertise and reliable power solutions.",
    url: "https://hitechpowerbd.com/",
    image: "https://dev-commercial-roofing-three.pantheonsite.io/wp-content/uploads/2026/05/HITECH-POWER-ENGINEERING-05-11-2026_01_59_AM-scaled.png",
    category: "Industrial Engineering"
  }
];

export const PRICING_PACKAGES = [
  {
    name: "Basic",
    price: "80",
    delivery: "2–3 Days",
    features: [
      "1 Page Website",
      "Responsive Design",
      "WordPress Setup",
      "Contact Form",
      "Basic SEO",
      "Speed Optimization",
      "Social Links"
    ]
  },
  {
    name: "Standard",
    price: "180",
    delivery: "4–6 Days",
    popular: true,
    features: [
      "Up to 5 Pages",
      "Fully Responsive",
      "WordPress Customization",
      "Contact Form Setup",
      "SEO Setup",
      "Speed Optimization",
      "Security Setup",
      "Social Integration",
      "7 Days Support"
    ]
  },
  {
    name: "Premium",
    price: "350",
    delivery: "7–10 Days",
    features: [
      "Up to 10 Pages",
      "WooCommerce Setup",
      "Payment Integration",
      "Premium Design",
      "Product Upload",
      "SEO Structure",
      "Speed + Security Optimization",
      "Advanced Customization",
      "14 Days Support"
    ]
  }
];

export const EXTRA_SERVICES = [
  "Website Migration",
  "Bug Fixing",
  "Maintenance",
  "Redesign",
  "Malware Removal",
  "Backup Setup",
  "Hosting Support",
  "Elementor Pro Customization"
];

export const CONTACT_INFO = {
  email: "mrayan1127@gmail.com",
  phone: "+880 1351-984261",
  location: "Dinajpur, Bangladesh"
};
