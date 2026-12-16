import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import FoldSend from "./components/FoldSend";
import RubberSegment from "./components/RubberSegment";

const asset = (name: string) => `/assets/${name}`;
const WHATSAPP_NUMBER_RAW = "237680598126";
const WHATSAPP_NUMBER_DISPLAY = "+237 680 598 126";

interface Vehicle {
  id: string;
  brand: string;
  model: string;
  fullTitle: string;
  price: string;
  year: string;
  mileage: string;
  image: string;
  blendMultiply?: boolean;
  bodyType: string;
  transmission: string;
  fuel: string;
  drivetrain: string;
  horsepower: string;
  exteriorColor: string;
  interiorColor: string;
  engine: string;
  vinCode: string;
  location: string;
  summary: string;
  features: string[];
}

const VEHICLES: Vehicle[] = [
  {
    id: "bmw-m3-competition-2022",
    brand: "BMW",
    model: "M3 Competition",
    fullTitle: "BMW M3 Competition G80",
    price: "$18,000",
    year: "2022",
    mileage: "21,000km",
    image: asset("168eba8ed24830fb.webp"),
    bodyType: "Sports Sedan",
    transmission: "8-Speed M Steptronic",
    fuel: "Petrol · Twin-Turbo",
    drivetrain: "M xDrive AWD",
    horsepower: "503 hp",
    exteriorColor: "Skyscraper Grey Metallic",
    interiorColor: "Kyalami Orange / Black Merino",
    engine: "3.0L Twin-Turbo Inline-6",
    vinCode: "WBS33AY0XNFM82104",
    location: "Berlin Showroom · Charlottenburg",
    summary:
      "Single-owner German-spec BMW M3 Competition equipped with carbon exterior aero splitters, forged black multi-spoke wheels, M Carbon bucket seats, and full BMW Berlin service records.",
    features: [
      "M Carbon Exterior Package & Front Aero Canards",
      "Laserlight Headlamps with Yellow DRL Signature",
      "Harman Kardon Surround Sound & Live Cockpit Pro",
      "Adaptive M Suspension & M Compound Red Brakes",
      "150-Point Berlin Auto Technical Inspection Passed",
      "12-Month Powertrain & Electronics Warranty Included",
    ],
  },
  {
    id: "mercedes-amg-c63-coupe-2023",
    brand: "Mercedes",
    model: "AMG C63 S",
    fullTitle: "Mercedes-AMG C63 S Coupe",
    price: "$24,500",
    year: "2023",
    mileage: "14,200km",
    image: asset("car-mercedes-c63.webp"),
    blendMultiply: true,
    bodyType: "Performance Coupe",
    transmission: "9-Speed AMG SPEEDSHIFT",
    fuel: "Petrol · Biturbo",
    drivetrain: "Rear-Wheel Drive",
    horsepower: "503 hp",
    exteriorColor: "Obsidian Black Metallic",
    interiorColor: "Anthracite Nappa Leather",
    engine: "4.0L Handcrafted V8 Biturbo",
    vinCode: "W1KWJ8HB4PG119402",
    location: "Berlin Showroom · Charlottenburg",
    summary:
      "Handcrafted AMG V8 coupe finished in Obsidian Black over cross-spoke forged matte wheels with ceramic-composite front brakes, Panamericana grille, and panoramic glass roof.",
    features: [
      "AMG Night Package & Panamericana Vertical Grille",
      "Burmester 3D High-End Surround Audio",
      "AMG Performance Exhaust with Switchable Valves",
      "MULTIBEAM LED Adaptive Headlights",
      "360° Parking Camera & DISTRONIC Cruise Assist",
      "Complete Digital Service Booklet & DEKRA Certificate",
    ],
  },
  {
    id: "audi-rs5-sportback-2023",
    brand: "Audi",
    model: "RS5 Sportback",
    fullTitle: "Audi RS5 Sportback Quattro",
    price: "$22,900",
    year: "2023",
    mileage: "17,800km",
    image: asset("car-audi-rs5.webp"),
    blendMultiply: true,
    bodyType: "5-Door Fastback",
    transmission: "8-Speed Tiptronic",
    fuel: "Petrol · TFSI Twin-Turbo",
    drivetrain: "Quattro Permanent AWD",
    horsepower: "444 hp",
    exteriorColor: "Glacier White Metallic",
    interiorColor: "Black Fine Nappa / Red Honeycomb",
    engine: "2.9L TFSI Twin-Turbo V6",
    vinCode: "WUABWCF57PA904518",
    location: "Berlin Showroom · Charlottenburg",
    summary:
      "Effortless four-season Autobahn grand tourer combining five-door practicality with Quattro grip, Matrix LED lighting, black optic styling, and RS sport suspension plus.",
    features: [
      "Black Optic Carbon Exterior Styling Package",
      "Matrix LED Headlights with Dynamic Light Sequencing",
      "Audi Virtual Cockpit Plus with RS Performance Layout",
      "Bang & Olufsen 3D Sound System",
      "Heated & Massage Fine Nappa Honeycomb Front Seats",
      "Accident-Free History · Ready for Immediate Delivery",
    ],
  },
  {
    id: "toyota-gr-supra-2022",
    brand: "Toyota",
    model: "GR Supra 3.0",
    fullTitle: "Toyota GR Supra 3.0 Legend",
    price: "$16,800",
    year: "2022",
    mileage: "26,400km",
    image: asset("car-toyota-supra.webp"),
    blendMultiply: true,
    bodyType: "Sports Coupe",
    transmission: "8-Speed Sport Automatic",
    fuel: "Petrol · Turbo",
    drivetrain: "Rear-Wheel Drive + Active Diff",
    horsepower: "382 hp",
    exteriorColor: "Tungsten Silver Metallic",
    interiorColor: "Black Alcantara & Leather",
    engine: "3.0L Twin-Scroll Turbo Inline-6",
    vinCode: "WZ1DB0C07NW048319",
    location: "Berlin Showroom · Charlottenburg",
    summary:
      "Pure balanced two-seat sports coupe with 50:50 weight distribution, adaptive variable suspension, active rear sport differential, and forged 19-inch dark gunmetal alloys.",
    features: [
      "Active Rear Sport Differential & Brembo 4-Piston Brakes",
      "Full-Color Head-Up Display & Wireless Apple CarPlay",
      "12-Speaker JBL HiFi Surround System",
      "Carbon Fiber Mirror Caps & Interior Console Trim",
      "Adaptive Cruise Control & Blind-Spot Monitor",
      "Freshly Serviced with New Michelin Pilot Super Sport Tires",
    ],
  },
  {
    id: "hyundai-ioniq-5-n-2024",
    brand: "Hyundai",
    model: "IONIQ 5 N",
    fullTitle: "Hyundai IONIQ 5 N Performance",
    price: "$19,400",
    year: "2024",
    mileage: "9,500km",
    image: asset("car-hyundai-ioniq5n.webp"),
    blendMultiply: true,
    bodyType: "Electric Performance SUV",
    transmission: "Single-Speed + N e-Shift",
    fuel: "100% Electric · 84 kWh",
    drivetrain: "Dual-Motor HTRAC AWD",
    horsepower: "641 hp",
    exteriorColor: "Ecotronic Matte Grey",
    interiorColor: "Black N Alcantara Bucket Seats",
    engine: "Dual Permanent-Magnet Motors (800V)",
    vinCode: "KM8KNDAF3RU003917",
    location: "Berlin Showroom · Charlottenburg",
    summary:
      "Next-generation 800V ultra-fast-charging electric hot hatch crossover delivering 10–80% charge in 18 minutes, Parametric Pixel LED lighting, and forged 21-inch N wheels.",
    features: [
      "800V Architecture · 10% to 80% Fast Charge in 18 Mins",
      "N Grin Boost (641 hp) & N Torque Distribution",
      "Parametric Pixel LED Front & Rear Lamps",
      "BOSE Premium Audio & Dual 12.3-Inch Curved Displays",
      "Vehicle-to-Load (V2L) Power Outlet Inside & Out",
      "Factory Battery Warranty Valid Through 2032",
    ],
  },
  {
    id: "porsche-911-carrera-s-2022",
    brand: "Porsche",
    model: "911 Carrera S",
    fullTitle: "Porsche 911 Carrera S (992)",
    price: "$29,900",
    year: "2022",
    mileage: "18,900km",
    image: asset("car-porsche-911.webp"),
    blendMultiply: true,
    bodyType: "Iconic Sports Coupe",
    transmission: "8-Speed Porsche PDK",
    fuel: "Petrol · Twin-Turbo Flat-6",
    drivetrain: "Rear-Wheel Drive",
    horsepower: "443 hp",
    exteriorColor: "Crayon / Chalk Grey",
    interiorColor: "Slate Grey Full Club Leather",
    engine: "3.0L Twin-Turbocharged Flat-6",
    vinCode: "WP0ZZZ99ZNS214780",
    location: "Berlin Showroom · Charlottenburg",
    summary:
      "Timeless 992-generation Carrera S finished in sought-after Crayon Grey with Sport Chrono Package, PASM sport chassis, satin black Carrera S wheels, and Guards Red calipers.",
    features: [
      "Sport Chrono Package with Mode Switch & Launch Control",
      "Porsche Active Suspension Management (PASM)",
      "Switchable Porsche Sport Exhaust System",
      "PDLS+ Matrix LED Headlights in Black",
      "14-Way Electric Sports Seats with Memory Package",
      "Porsche Approved Inspection & Full Berlin History",
    ],
  },
];

const navItems = [
  { label: "Vehicles", href: "#collection" },
  { label: "About Us", href: "#about" },
  { label: "Contacts", href: "#contact" },
  { label: "Socials", href: "#socials" },
];

interface StepItem {
  number: string;
  title: string;
  description: string;
  align: "left" | "right";
  threshold: number;
}

const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    number: "01",
    title: "Find your car",
    description:
      "Browse our collection, explore available models and find the vehicle that suits your  needs.",
    align: "left",
    threshold: 0.06,
  },
  {
    number: "02",
    title: "Secure your choice",
    description:
      "Make your initial payment to reserve it and we’ll guide you through the next steps.",
    align: "right",
    threshold: 0.38,
  },
  {
    number: "03",
    title: "Get behind the wheel",
    description:
      "Complete your payment, arrange collection or delivery and enjoy your new ride.",
    align: "left",
    threshold: 0.72,
  },
];

const BRAND_LOGOS = [
  {
    name: "Mercedes-Benz",
    src: asset("9e4eabe67f1ac3b3.webp"),
    boxClass: "w-[138px] h-[136px] sm:w-[172px] sm:h-[170px]",
    imgClass: "left-[-17.93%] top-[-18.71%] w-[136.78%] h-[138.04%]",
  },
  {
    name: "Audi",
    src: asset("587efcbcf6fe301c.webp"),
    boxClass: "w-[252px] h-[97px] sm:w-[324px] sm:h-[125px]",
    imgClass: "left-[-4.35%] top-[-89.44%] w-[108.7%] h-[281.69%]",
  },
  {
    name: "Toyota",
    src: asset("00e78a0ddd5bb52b.webp"),
    boxClass: "w-[168px] h-[116px] sm:w-[210px] sm:h-[145px]",
    imgClass: "left-[-8.85%] top-[-35.68%] w-[117.99%] h-[170.94%]",
  },
  {
    name: "Hyundai",
    src: asset("2dd8f79ebdc27525.webp"),
    boxClass: "w-[212px] h-[107px] sm:w-[266px] sm:h-[134px]",
    imgClass: "left-[-3.67%] top-[-7.85%] w-[107.77%] h-[116.86%]",
  },
];

function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(message)}`;
}

function buildVehicleWhatsAppUrl(vehicle: Vehicle) {
  const msg = `Hello Berlin Auto! I am interested in purchasing the ${vehicle.year} ${vehicle.fullTitle} listed at ${vehicle.price} (${vehicle.mileage}). Could we talk about the price, availability, and next steps?`;
  return buildWhatsAppUrl(msg);
}

function WhatsAppIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.03 2C6.51 2 2.04 6.47 2.04 11.99c0 1.76.46 3.48 1.33 4.99L2 22l5.16-1.35a9.96 9.96 0 0 0 4.87 1.27h.01c5.51 0 9.98-4.47 9.98-9.99A9.96 9.96 0 0 0 12.03 2Zm5.82 14.12c-.24.68-1.41 1.3-1.97 1.38-.51.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.84 2.06.91 2.21.08.15.13.33.03.53-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.6.17.3.77 1.27 1.66 2.06 1.14 1.02 2.1 1.33 2.4 1.48.3.15.47.13.65-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.49.22.57.35.07.12.07.72-.17 1.4Z" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className="relative block w-[18px] h-[14px]" aria-hidden="true">
      <span
        className={`absolute left-0 w-[18px] h-[1.75px] rounded-full bg-current transition-all duration-200 ${open ? "top-[6px] rotate-45" : "top-[1px]"
          }`}
      />
      <span
        className={`absolute left-0 top-[6px] w-[18px] h-[1.75px] rounded-full bg-current transition-opacity duration-200 ${open ? "opacity-0" : "opacity-100"
          }`}
      />
      <span
        className={`absolute left-0 w-[18px] h-[1.75px] rounded-full bg-current transition-all duration-200 ${open ? "top-[6px] -rotate-45" : "top-[11px]"
          }`}
      />
    </span>
  );
}

function GlassSurface({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 bg-white/29 backdrop-blur-[12px] backdrop-saturate-[135%] border border-white/45 shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.72),inset_0_-1px_2px_rgba(255,255,255,0.28)] ${className}`}
    />
  );
}

function ReviewsCard({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <div
        className="relative inline-flex flex-col items-center justify-center rounded-[26px] px-5 pt-3.5 pb-2.5"
        aria-label="More than 50 customer reviews"
      >
        <GlassSurface className="rounded-[26px]" />
        <div className="relative z-10 flex items-center justify-center">
          <img
            src={asset("1b67404a0363bc9b.webp")}
            width={56}
            height={56}
            alt=""
            className="block w-[56px] h-[56px] rounded-full object-cover"
          />
          <img
            src={asset("62e12b4a35f95251.webp")}
            width={56}
            height={56}
            alt=""
            className="block w-[56px] h-[56px] -ml-[16px] rounded-full object-cover"
          />
          <img
            src={asset("2253be12f94c5425.webp")}
            width={56}
            height={56}
            alt=""
            className="block w-[56px] h-[56px] -ml-[18px] rounded-full object-cover"
          />
          <div className="relative flex items-center justify-center w-[56px] h-[56px] -ml-[14px] overflow-hidden rounded-full">
            <img
              src={asset("ebd9042c5bc8bf61.svg")}
              alt=""
              className="block max-w-none shrink-0 scale-[0.61]"
            />
            <img
              src={asset("d4535eb90637767a.svg")}
              alt=""
              className="absolute block max-w-none shrink-0 scale-[0.61]"
            />
          </div>
        </div>
        <p className="relative z-10 mt-1.5 font-['Geist:Regular'] text-[20px] leading-[0.99] text-[#363535]">
          +50 Reviews
        </p>
      </div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 360, damping: 24 }}
      className="relative w-[312px] h-[159px] rounded-[30px]"
      aria-label="More than 50 customer reviews"
    >
      <GlassSurface className="rounded-[30px]" />
      <div className="relative z-10 w-full h-full">
        <img
          src={asset("1b67404a0363bc9b.webp")}
          width={92}
          height={92}
          alt=""
          className="absolute left-[23px] top-[21px] block w-[92px] h-[92px] rounded-full object-cover"
        />
        <img
          src={asset("62e12b4a35f95251.webp")}
          width={92}
          height={92}
          alt=""
          className="absolute left-[84px] top-[21px] block w-[92px] h-[92px] rounded-full object-cover"
        />
        <img
          src={asset("2253be12f94c5425.webp")}
          width={92}
          height={92}
          alt=""
          className="absolute left-[137px] top-[21px] block w-[92px] h-[92px] rounded-full object-cover"
        />
        <div className="absolute left-[206px] top-[21px] flex items-center justify-center w-[92px] h-[92px]">
          <img
            src={asset("ebd9042c5bc8bf61.svg")}
            alt=""
            className="absolute inset-0 block max-w-none"
          />
          <img
            src={asset("d4535eb90637767a.svg")}
            alt=""
            className="relative z-10 block max-w-none"
          />
        </div>
        <p className="absolute left-[58px] top-[119px] w-[197px] text-center font-['Geist:Regular'] text-[28px] leading-[0.99] text-[#363535]">
          +50 Reviews
        </p>
      </div>
    </motion.div>
  );
}

function HeroCarStage() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none relative mx-auto mt-3 lg:mt-0 lg:absolute lg:left-[50.15%] lg:bottom-[46px] lg:-translate-x-1/2 flex items-end justify-center w-[min(86vw,455px)] aspect-[455/345]"
    >
      <div
        className="relative w-[455px] h-[345px] shrink-0 origin-bottom"
        style={{
          transform: "scale(var(--hero-car-scale, 1))",
        }}
      >
        <img
          src={asset("05ff3aa2d77ad956.svg")}
          alt=""
          className="absolute left-[-24px] top-[274.5px] block max-w-none"
        />

        <div className="absolute left-[5.5px] top-0 w-[443px] h-[345px] overflow-hidden">
          <img
            src={asset("37c3dbfa98bda5f7.webp")}
            alt=""
            className="absolute left-[-4.07%] top-[-23.91%] w-[108.47%] h-[139.13%] max-w-none"
          />
        </div>

        <div className="absolute left-[27.63px] top-[125.26px] flex items-center justify-center w-[81.734px] h-[39.488px] mix-blend-screen">
          <div className="flex-none rotate-[14deg]">
            <img src={asset("ae646b8f2327ab2d.svg")} alt="" className="block max-w-none" />
          </div>
        </div>
        <div className="absolute left-[37.58px] top-[132.28px] flex items-center justify-center w-[61.849px] h-[25.43px] mix-blend-screen">
          <div className="flex-none rotate-[14deg]">
            <img src={asset("df961f61a677ff3f.svg")} alt="" className="block max-w-none" />
          </div>
        </div>
        <div className="absolute left-[42.15px] top-[137.86px] flex items-center justify-center w-[42.69px] h-[14.284px]">
          <div className="flex-none rotate-[14deg]">
            <img src={asset("ee7dcd850d3a40f2.svg")} alt="" className="block max-w-none" />
          </div>
        </div>

        <div className="absolute left-[343.63px] top-[125.26px] flex items-center justify-center w-[81.734px] h-[39.488px] mix-blend-screen">
          <div className="flex-none -rotate-[14deg]">
            <img src={asset("e6cacd772aab85e8.svg")} alt="" className="block max-w-none" />
          </div>
        </div>
        <div className="absolute left-[353.58px] top-[132.28px] flex items-center justify-center w-[61.849px] h-[25.43px] mix-blend-screen">
          <div className="flex-none -rotate-[14deg]">
            <img src={asset("c384768b2f6a8e3e.svg")} alt="" className="block max-w-none" />
          </div>
        </div>
        <div className="absolute left-[368.15px] top-[137.86px] flex items-center justify-center w-[42.69px] h-[14.284px]">
          <div className="flex-none -rotate-[14deg]">
            <img src={asset("47cf4d48d7e681ea.svg")} alt="" className="block max-w-none" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function SiteHeader({
  onNavigateHome,
  variant = "hero",
}: {
  onNavigateHome?: () => void;
  variant?: "hero" | "solid";
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
    if (onNavigateHome) onNavigateHome();
  };

  return (
    <header
      ref={headerRef}
      className={`relative z-30 flex items-center justify-between gap-4 w-full px-4 sm:px-8 lg:px-12 ${variant === "hero"
        ? "pt-5 lg:pt-[34px]"
        : "py-5 bg-[#eff4f6]/90 backdrop-blur-md border-b border-black/5"
        }`}
    >
      <a
        href="#"
        onClick={(e) => {
          if (onNavigateHome) {
            e.preventDefault();
            onNavigateHome();
          }
        }}
        aria-label="Berlin Auto home"
        className="flex items-center gap-3 shrink-0"
      >
        <img
          src={asset("332f3c3d81f29d94.webp")}
          alt=""
          className={`block object-contain shrink-0 w-[46px] h-[46px] lg:w-[62px] lg:h-[62px] ${variant === "solid" ? "invert brightness-25" : ""
            }`}
        />
      </a>

      <nav
        aria-label="Primary navigation"
        className="relative hidden lg:flex items-center justify-between w-[min(60.5vw,775px)] h-[62px] px-11 rounded-[24px]"
      >
        <GlassSurface
          className={`rounded-[24px] ${variant === "solid" ? "!bg-white/75 !border-black/10" : ""}`}
        />
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={handleNavClick}
            className="relative z-10 font-['Geist:Medium'] font-medium text-[20px] xl:text-[24px] leading-[0.9] text-[#363535] whitespace-nowrap transition-opacity hover:opacity-65"
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="flex items-center justify-end gap-2.5 shrink-0">
        <motion.a
          href="#contact"
          onClick={handleNavClick}
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 450, damping: 24 }}
          className="inline-flex items-center justify-center h-[44px] lg:h-[62px] px-4 sm:px-5 lg:w-[178px] rounded-[30px] bg-[#363535] text-white font-['Geist:Regular'] text-[15px] lg:text-[22px] xl:text-[24px] leading-[0.9] whitespace-nowrap hover:bg-[#1f1e1e]"
        >
          Get in touch
        </motion.a>
        <motion.button
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", stiffness: 500, damping: 25 }}
          className="grid lg:hidden place-items-center w-[44px] h-[44px] rounded-full bg-[#363535] text-white cursor-pointer hover:bg-[#1f1e1e]"
        >
          <MenuIcon open={menuOpen} />
        </motion.button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden absolute top-[72px] right-4 sm:right-8 flex flex-col w-[min(256px,calc(100vw-32px))] p-2.5 rounded-[24px] bg-white/85 backdrop-blur-xl border border-white/70 shadow-[0_18px_42px_rgba(30,35,40,0.18)]"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={handleNavClick}
                className="px-4 py-3 rounded-[16px] font-['Geist:Medium'] font-medium text-[18px] text-[#363535] transition-colors hover:bg-black/5"
              >
                {item.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const updateScale = () => {
      const el = heroRef.current;
      if (!el) return;
      const vw = window.innerWidth;
      let carScale = 1;
      if (vw < 1024) {
        carScale = Math.min(455, vw * 0.86) / 455;
      } else {
        carScale = Math.min(1, Math.max(0.8, (vw * 0.3555) / 455));
      }
      el.style.setProperty("--hero-car-scale", carScale.toFixed(4));
    };
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative w-full overflow-hidden isolate bg-[#c4dce4] pb-12 lg:pb-0 lg:h-[clamp(820px,70vw,915px)]"
    >
      <div className="pointer-events-none absolute inset-x-[-0.35%] top-[-10.6%] bottom-0 -z-20">
        <picture className="block w-full h-full">
          <source media="(max-width: 767px)" srcSet={asset("hero-road-mobile.webp")} />
          <img
            src={asset("810b8ccd17ff3bcb.webp")}
            alt=""
            fetchPriority="high"
            decoding="sync"
            className="block w-full h-full object-cover object-bottom"
          />
        </picture>
      </div>

      <SiteHeader variant="hero" />

      <div className="relative z-10 flex flex-col items-center text-center w-[min(92%,640px)] mx-auto mt-6 sm:mt-8 lg:mt-[50px]">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[607px] font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] font-extrabold text-[clamp(34px,9.2vw,52px)] lg:text-[64px] leading-[0.91] text-[#363535]"
        >
          Your trusted car dealership in berlin.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[618px] mt-3.5 lg:mt-[18px] font-['Geist:Light'] font-light text-[clamp(16px,4.3vw,22px)] lg:text-[28px] leading-[0.99] text-[#363535]"
        >
          Discover a curated selection of your favourite vehicle made affordable
        </motion.p>

        <motion.a
          href="#collection"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", stiffness: 420, damping: 22 }}
          className="group relative inline-flex items-center justify-between w-[264px] h-[54px] lg:w-[311px] lg:h-[62px] mt-5 lg:mt-[38px] pl-6 pr-[6px] lg:pr-[7px] rounded-[30px] bg-[#363535] text-white font-['Geist:Regular'] text-[19px] lg:text-[24px] leading-[0.9] hover:bg-[#1f1e1e] shadow-[0_12px_28px_rgba(35,35,35,0.22)]"
        >
          <span className="flex-1 text-center pr-1.5">Explore Vehicles</span>
          <motion.span
            className="flex items-center justify-center w-[72px] h-[44px] lg:w-[86px] lg:h-[51px] rounded-[30px] bg-white shrink-0 overflow-hidden"
            whileHover={{ scale: 1.04 }}
          >
            <motion.img
              src={asset("f3594df886dc1fb6.svg")}
              alt=""
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.1, repeat: Infinity, repeatDelay: 2.2, ease: "easeInOut" }}
              className="block max-w-none scale-[0.85] lg:scale-100 transition-transform duration-300 ease-out group-hover:translate-x-2"
            />
          </motion.span>
        </motion.a>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 lg:hidden"
        >
          <ReviewsCard compact />
        </motion.div>
      </div>

      <HeroCarStage />

      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:block absolute right-[21px] bottom-[56px] z-20"
      >
        <ReviewsCard />
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[68px] lg:h-[88px] z-10 bg-gradient-to-b from-transparent via-white/65 to-white"
      />
    </section>
  );
}

function HowItWorksSection() {
  const roadTrackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [maxTravel, setMaxTravel] = useState(960);
  const [isMobileRoad, setIsMobileRoad] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const measureAndUpdate = () => {
      const track = roadTrackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight;
      const mobile = window.innerWidth < 768;
      setIsMobileRoad(mobile);

      const carHeight = mobile ? 128 : 241;
      const topPad = mobile ? 18 : 24;
      const bottomPad = mobile ? 24 : 36;
      const travel = Math.max(0, rect.height - carHeight - topPad - bottomPad);
      setMaxTravel(travel);

      const startPoint = vh * 0.62;
      const endPoint = vh * 0.42;
      const totalScrollDistance = rect.height - (startPoint - endPoint);
      const scrolled = startPoint - rect.top;
      const raw = totalScrollDistance > 0 ? scrolled / totalScrollDistance : 0;
      const clamped = Math.min(1, Math.max(0, raw));
      setProgress(clamped);
    };

    const onScrollOrResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measureAndUpdate);
    };

    measureAndUpdate();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  const carScale = isMobileRoad ? 0.53 : 1;
  const carTopOffset = isMobileRoad ? 18 : 24;

  return (
    <section id="how-it-works" className="relative bg-white pt-8 sm:pt-12 pb-16 sm:pb-24 overflow-hidden">
      <div className="flex items-center justify-center gap-2 sm:gap-3 px-4 mb-6 sm:mb-10">
        <h2 className="font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] font-extrabold text-[30px] sm:text-[40px] leading-[0.91] text-[#363535]">
          How it works
        </h2>
        <div className="relative w-[64px] h-[68px] sm:w-[86px] sm:h-[91px] overflow-hidden shrink-0" aria-hidden="true">
          <img
            src={asset("473348915e9924cf.webp")}
            alt=""
            className="absolute left-[-14.25%] top-[-6.29%] w-[377.4%] h-[238.69%] max-w-none pointer-events-none"
          />
        </div>
      </div>

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-8">
        <div
          ref={roadTrackRef}
          className="relative h-[940px] sm:h-[1040px] md:h-[1380px] lg:h-[1520px]"
        >
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-2 sm:left-5 md:left-1/2 md:-translate-x-1/2 w-[96px] sm:w-[116px] md:w-[230px] lg:w-[305px] overflow-hidden"
          >
            <img
              src={asset("12aed7fd57e44d86.webp")}
              alt=""
              loading="lazy"
              decoding="async"
              className="block w-full h-full object-cover object-center"
            />
            <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white via-white/60 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white via-white/55 to-transparent" />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-20 left-[50px] sm:left-[63px] md:left-1/2 -translate-x-1/2 will-change-transform"
            style={{
              top: `${carTopOffset}px`,
              transform: `translate3d(0, ${progress * maxTravel}px, 0)`,
            }}
          >
            <div
              className="relative w-[161px] h-[241px] origin-top"
              style={{
                transform: `scale(${carScale})`,
              }}
            >
              <div className="absolute left-1/2 -bottom-10 -translate-x-1/2 w-[116px] h-[64px] rounded-full bg-white/35 blur-xl" />
              <div className="absolute inset-0 overflow-hidden">
                <img
                  src={asset("38f3e5dd7e7d820a.webp")}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute left-[-27.97%] top-[-48.58%] w-[155.93%] h-[185.8%] max-w-none drop-shadow-[0_18px_20px_rgba(0,0,0,0.45)]"
                />
              </div>
            </div>
          </div>

          {HOW_IT_WORKS_STEPS.map((step, index) => {
            const isRevealed = progress >= step.threshold;
            const verticalPositionClass =
              index === 0
                ? "top-[7%] md:top-[9%]"
                : index === 1
                  ? "top-[41%] md:top-[42%]"
                  : "top-[74%] md:top-[75%]";

            const sidePlacementClass =
              step.align === "left"
                ? "left-[116px] sm:left-[148px] right-2 md:left-0 md:right-auto md:w-[calc(50%-135px)] lg:w-[calc(50%-178px)]"
                : "left-[116px] sm:left-[148px] right-2 md:left-auto md:right-0 md:w-[calc(50%-135px)] lg:w-[calc(50%-178px)]";

            return (
              <div
                key={step.number}
                className={`absolute ${verticalPositionClass} ${sidePlacementClass} transition-all duration-700 ease-out ${isRevealed ? "opacity-100 translate-y-0" : "opacity-15 translate-y-8"
                  }`}
              >
                {step.align === "left" ? (
                  <div className="flex flex-col items-start md:items-center lg:items-start max-w-[468px]">
                    <div className="flex items-center gap-3 lg:gap-4">
                      <span className="font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] font-extrabold text-[54px] sm:text-[68px] lg:text-[96px] leading-[0.91] text-[#363535]">
                        {step.number}
                      </span>
                      <h3 className="font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] font-extrabold text-[26px] sm:text-[34px] lg:text-[48px] leading-[0.82] lg:leading-[0.76] text-[#363535] max-w-[260px]">
                        {step.title}
                      </h3>
                    </div>
                    <p className="mt-3 lg:mt-4 font-['Geist:Regular'] text-[16px] sm:text-[20px] lg:text-[28px] leading-[1.08] lg:leading-[0.99] text-black md:text-center lg:text-left">
                      {step.description}
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col items-start md:items-end max-w-[440px] md:ml-auto">
                    <div className="flex items-center gap-3 lg:gap-4 md:flex-row">
                      <span className="md:hidden font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] font-extrabold text-[54px] sm:text-[68px] leading-[0.91] text-[#363535]">
                        {step.number}
                      </span>
                      <h3 className="font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] font-extrabold text-[26px] sm:text-[34px] lg:text-[48px] leading-[0.82] lg:leading-[0.76] text-[#363535] md:text-right max-w-[270px]">
                        {step.title}
                      </h3>
                      <span className="hidden md:inline-block font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] font-extrabold text-[68px] lg:text-[96px] leading-[0.91] text-[#363535]">
                        {step.number}
                      </span>
                    </div>
                    <p className="mt-3 lg:mt-4 font-['Geist:Regular'] text-[16px] sm:text-[20px] lg:text-[28px] leading-[1.08] lg:leading-[0.99] text-black md:text-center">
                      {step.description}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function BrandLogoMarquee() {
  const repeatedLogos = [...BRAND_LOGOS, ...BRAND_LOGOS, ...BRAND_LOGOS];

  return (
    <section aria-label="Partner automotive brands" className="relative py-8 sm:py-12 bg-white overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-32 bg-gradient-to-r from-white to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-32 bg-gradient-to-l from-white to-transparent"
      />

      <div className="flex w-max hover:[animation-play-state:paused] animate-[brand-marquee_28s_linear_infinite]">
        {[0, 1].map((trackIdx) => (
          <div
            key={trackIdx}
            aria-hidden={trackIdx === 1}
            className="flex items-center gap-12 sm:gap-20 pr-12 sm:pr-20 shrink-0"
          >
            {repeatedLogos.map((logo, idx) => (
              <div
                key={`${logo.name}-${idx}`}
                className={`relative overflow-hidden shrink-0 ${logo.boxClass} opacity-90 transition-opacity hover:opacity-100`}
              >
                <img
                  src={logo.src}
                  alt={trackIdx === 0 && idx < BRAND_LOGOS.length ? logo.name : ""}
                  className={`absolute max-w-none pointer-events-none ${logo.imgClass}`}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function VehicleCard({
  vehicle,
  onSelect,
  index = 0,
}: {
  vehicle: Vehicle;
  onSelect: (vehicle: Vehicle) => void;
  index?: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.24), ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.985 }}
      className="group"
    >
      <button
        type="button"
        onClick={() => onSelect(vehicle)}
        className="w-full text-left rounded-[30px] p-4 sm:p-5 bg-white border border-black/[0.06] shadow-[0_8px_30px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#363535]/25 hover:shadow-[0_20px_44px_rgba(54,53,53,0.10)] cursor-pointer"
      >
        <div className="relative w-full aspect-[519/256] flex items-center justify-center overflow-hidden rounded-[20px] bg-white">
          <img
            src={vehicle.image}
            alt={`${vehicle.year} ${vehicle.fullTitle}`}
            className={`w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.04] ${vehicle.blendMultiply ? "mix-blend-multiply" : ""
              }`}
          />
        </div>

        <div className="mt-5 px-1">
          <div className="flex items-baseline justify-between gap-3 flex-wrap">
            <div>
              <h3 className="font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] font-extrabold text-[34px] sm:text-[42px] leading-[0.91] text-[#363535]">
                {vehicle.brand}
              </h3>
              <p className="mt-1 font-['Geist:Medium'] font-medium text-[15px] text-[#363535]/70">
                {vehicle.model} · {vehicle.horsepower}
              </p>
            </div>
            <span className="font-['Geist:Bold'] font-bold text-[26px] sm:text-[32px] leading-[0.99] text-[#363535]">
              {vehicle.price}
            </span>
          </div>

          <div className="mt-4 pt-3.5 border-t border-black/[0.07] flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-4 sm:gap-6">
              <span className="inline-flex items-center gap-1.5">
                <span className="relative flex items-center justify-center w-[38px] h-[34px] overflow-hidden shrink-0">
                  <img
                    src={asset("e2ba558ff3f6b191.svg")}
                    alt=""
                    className="block max-w-none shrink-0 scale-[0.55]"
                  />
                </span>
                <span className="font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] font-extrabold text-[26px] sm:text-[34px] leading-[0.91] text-[#363535]">
                  {vehicle.year}
                </span>
              </span>

              <span className="inline-flex items-center gap-1.5">
                <span className="relative flex items-center justify-center w-[32px] h-[32px] overflow-hidden shrink-0">
                  <img
                    src={asset("d0472c20070291bc.svg")}
                    alt=""
                    className="block max-w-none shrink-0 scale-[0.76]"
                  />
                </span>
                <span className="font-['Geist:Regular'] text-[20px] sm:text-[24px] leading-[0.99] text-black">
                  {vehicle.mileage}
                </span>
              </span>
            </div>

            <span className="inline-flex items-center justify-center w-[42px] h-[42px] rounded-full bg-[#363535] text-white transition-transform duration-200 group-hover:translate-x-1">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </div>
        </div>
      </button>
    </motion.article>
  );
}

function CollectionSection({ onSelectVehicle }: { onSelectVehicle: (vehicle: Vehicle) => void }) {
  const [selectedBrand, setSelectedBrand] = useState<string>("All");
  const brands = useMemo(() => ["All", ...Array.from(new Set(VEHICLES.map((v) => v.brand)))], []);
  const filterScrollRef = useRef<HTMLDivElement>(null);

  const scrollFilterBy = (delta: number) => {
    filterScrollRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  const filteredVehicles = useMemo(
    () =>
      selectedBrand === "All"
        ? VEHICLES
        : VEHICLES.filter((vehicle) => vehicle.brand === selectedBrand),
    [selectedBrand]
  );

  return (
    <section id="collection" className="py-16 sm:py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] font-extrabold text-[28px] sm:text-[40px] leading-[0.91] text-[#363535]">
            Collection
          </p>
          <h2 className="mt-3 font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] font-extrabold text-[clamp(36px,8vw,64px)] leading-[0.91] text-[#363535]">
            Find your next car.
          </h2>
          <p className="max-w-[560px] mx-auto mt-4 font-['Geist:Light'] font-light text-[18px] sm:text-[22px] leading-[1.15] text-[#363535]/85">
            Click any vehicle to inspect full specifications, history, and message us directly on WhatsApp to discuss pricing and reserve.
          </p>
        </motion.div>

        <div className="mt-8 sm:mt-10 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => scrollFilterBy(-160)}
            aria-label="Scroll brands left"
            className="md:hidden shrink-0 grid place-items-center w-9 h-9 rounded-full bg-[#f3f5f6] text-[#363535] hover:bg-[#e6eaec] active:scale-95 transition"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <div className="relative min-w-0 max-w-full">
            <div
              ref={filterScrollRef}
              className="max-w-full overflow-x-auto no-scrollbar py-1 scroll-smooth"
            >
              <RubberSegment
                items={brands}
                value={selectedBrand}
                onChange={(val) => setSelectedBrand(val)}
                trackColor="#f3f5f6"
                thumbColor="#363535"
                textColor="#363535"
                activeTextColor="#ffffff"
                size="lg"
                radius={999}
                inset={4}
                equalSlots
                stretch={100}
                squash={3}
                speed={1}
                glide={75}
                draggable
                aria-label="Filter vehicles by brand"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => scrollFilterBy(160)}
            aria-label="Scroll brands right"
            className="md:hidden shrink-0 grid place-items-center w-9 h-9 rounded-full bg-[#f3f5f6] text-[#363535] hover:bg-[#e6eaec] active:scale-95 transition"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-10">
          {filteredVehicles.map((vehicle, index) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} index={index} onSelect={onSelectVehicle} />
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  const leftFeatures = [
    {
      title: "150-Point DEKRA Inspection",
      description:
        "Every vehicle passes mechanical, diagnostic, and paint-depth verification in our Berlin workshop before listing.",
    },
    {
      title: "Direct Transparent Pricing",
      description:
        "Zero hidden broker markups. Negotiate directly with our team on price, reservation deposits, and registration.",
    },
  ];

  const rightFeatures = [
    {
      title: "12-Month EU Warranty",
      description:
        "Comprehensive powertrain and electronics coverage across Germany and the European Union from day one.",
    },
    {
      title: "Doorstep Delivery & Export",
      description:
        "Collect in Charlottenburg or schedule enclosed delivery anywhere in Germany, Europe, or international port.",
    },
  ];

  const stats = [
    { value: "+500", label: "Vehicles Delivered" },
    { value: "4.9/5", label: "Verified Buyer Rating" },
    { value: "100%", label: "DEKRA Certified" },
  ];

  return (
    <section id="about" className="py-16 sm:py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Centered Editorial Header matching How It Works & Collection */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-[740px] mx-auto"
        >
          <p className="font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] font-extrabold text-[28px] sm:text-[40px] leading-[0.91] text-[#363535]">
            About Us
          </p>
          <h2 className="mt-3 font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] font-extrabold text-[clamp(34px,6.5vw,58px)] leading-[0.92] text-[#363535]">
            Curated German engineering, made accessible.
          </h2>
          <p className="mt-4 font-['Geist:Light'] font-light text-[18px] sm:text-[22px] leading-[1.2] text-[#363535]/85">
            Founded in Berlin, we hand-select low-mileage performance and executive cars from verified collections—combining showroom pedigree with direct personal service.
          </p>
        </motion.div>

        {/* 21st.dev-inspired 3-Column Symmetrical Showcase */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left 2 Features */}
          <div className="lg:col-span-4 space-y-8 sm:space-y-10">
            {leftFeatures.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group rounded-[26px] border border-black/[0.06] bg-[#fafbfc] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(54,53,53,0.07)]"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#363535] text-white">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="mt-4 font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] font-extrabold text-[22px] sm:text-[24px] leading-[0.98] text-[#363535]">
                  {item.title}
                </h3>
                <p className="mt-2.5 font-['Geist:Regular'] text-[15px] sm:text-[16px] leading-[1.4] text-[#363535]/80">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Center Tall Showroom Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="group relative rounded-[32px] overflow-hidden aspect-[4/5] bg-[#363535] shadow-[0_22px_50px_rgba(54,53,53,0.14)]">
              <img
                src={asset("berlin-showroom.webp")}
                alt="Berlin Auto glass showroom in Charlottenburg"
                loading="lazy"
                decoding="async"
                className="block w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-x-4 bottom-4 rounded-[22px] p-4 sm:p-5">
                <GlassSurface className="rounded-[22px] !bg-white/45" />
                <p className="relative z-10 font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] font-extrabold text-[20px] leading-[0.95] text-[#1f1e1e]">
                  Charlottenburg Showroom
                </p>
                <p className="relative z-10 mt-1 font-['Geist:Medium'] font-medium text-[14px] text-[#1f1e1e]/85">
                  Kurfürstendamm 182 · Berlin, Germany
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right 2 Features */}
          <div className="lg:col-span-4 space-y-8 sm:space-y-10">
            {rightFeatures.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group rounded-[26px] border border-black/[0.06] bg-[#fafbfc] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(54,53,53,0.07)]"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#363535] text-white">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 4v5c0 5-3.5 8-7 9-3.5-1-7-4-7-9V7l7-4z" />
                  </svg>
                </div>
                <h3 className="mt-4 font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] font-extrabold text-[22px] sm:text-[24px] leading-[0.98] text-[#363535]">
                  {item.title}
                </h3>
                <p className="mt-2.5 font-['Geist:Regular'] text-[15px] sm:text-[16px] leading-[1.4] text-[#363535]/80">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Clean Editorial Metrics Strip */}
        <div className="mt-12 sm:mt-16 pt-10 border-t border-black/[0.08] grid grid-cols-3 gap-4 sm:gap-8 text-center">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] font-extrabold text-[clamp(28px,5vw,52px)] leading-[0.91] text-[#363535]">
                {stat.value}
              </p>
              <p className="mt-2 font-['Geist:Regular'] text-[13px] sm:text-[16px] text-[#363535]/75">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [name, setName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [selectedCar, setSelectedCar] = useState(
    `${VEHICLES[0].year} ${VEHICLES[0].fullTitle} (${VEHICLES[0].price})`
  );
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const customMessage = `Hello Berlin Auto! My name is ${name || "a prospective buyer"}${contactInfo ? ` (${contactInfo})` : ""
      }. I would like to discuss ${selectedCar}.${notes ? ` Message: ${notes}` : ""}`;
    setSubmitted(true);
    window.open(buildWhatsAppUrl(customMessage), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 rounded-[30px] bg-[#363535] text-white p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="font-['Geist:Medium'] font-medium text-[15px] uppercase tracking-wider text-white/75">
                Contacts
              </p>
              <h2 className="mt-2 font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] font-extrabold text-[36px] sm:text-[48px] leading-[0.92] text-white">
                Let’s talk about your next car.
              </h2>
              <p className="mt-4 font-['Geist:Light'] font-light text-[17px] sm:text-[20px] leading-[1.25] text-white/85">
                Reach our sales desk directly on WhatsApp to negotiate price, request a live walkaround video, or book a test drive in Berlin.
              </p>

              <div className="mt-8 space-y-5 font-['Geist:Regular'] text-[16px] sm:text-[18px]">
                <div>
                  <p className="text-[13px] uppercase tracking-wider text-white/65">
                    WhatsApp Sales Desk
                  </p>
                  <p className="mt-1 font-['Geist:Medium'] text-[20px] text-white">
                    {WHATSAPP_NUMBER_DISPLAY}
                  </p>
                </div>
                <div>
                  <p className="text-[13px] uppercase tracking-wider text-white/65">
                    Showroom Address
                  </p>
                  <p className="mt-1 text-white/95">Kurfürstendamm 182, 10707 Berlin</p>
                </div>
                <div>
                  <p className="text-[13px] uppercase tracking-wider text-white/65">
                    Opening Hours
                  </p>
                  <p className="mt-1 text-white/95">Monday – Saturday · 09:00 – 19:00</p>
                </div>
              </div>
            </div>

            <div className="mt-9 pt-6 border-t border-white/15">
              <a
                href={buildWhatsAppUrl(
                  "Hello Berlin Auto! I would like to inquire about your available vehicles and pricing."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 w-full h-[56px] px-6 rounded-[30px] bg-[#25D366] text-[#112618] font-['Geist:Bold'] font-bold text-[17px] sm:text-[18px] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-6 h-6" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-[30px] bg-[#f6f8f9] p-7 sm:p-10 border border-black/[0.06]">
            <h3 className="font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] font-extrabold text-[28px] sm:text-[36px] leading-[0.95] text-[#363535]">
              Send a direct inquiry
            </h3>
            <p className="mt-2 font-['Geist:Regular'] text-[16px] text-[#363535]/80">
              Fill out your details below to launch a pre-filled WhatsApp conversation with our Berlin team.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block font-['Geist:Medium'] font-medium text-[14px] text-[#363535] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Lukas Weber"
                    className="w-full h-[50px] px-4 rounded-[16px] bg-white border border-black/15 text-[#363535] placeholder:text-[#363535]/45 text-[16px]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inquiry-contact"
                    className="block font-['Geist:Medium'] font-medium text-[14px] text-[#363535] mb-1.5"
                  >
                    Phone or Email
                  </label>
                  <input
                    id="inquiry-contact"
                    type="text"
                    required
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="+49 170 1234567"
                    className="w-full h-[50px] px-4 rounded-[16px] bg-white border border-black/15 text-[#363535] placeholder:text-[#363535]/45 text-[16px]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-vehicle"
                  className="block font-['Geist:Medium'] font-medium text-[14px] text-[#363535] mb-1.5"
                >
                  Vehicle of Interest
                </label>
                <select
                  id="inquiry-vehicle"
                  value={selectedCar}
                  onChange={(e) => setSelectedCar(e.target.value)}
                  className="w-full h-[50px] px-4 rounded-[16px] bg-white border border-black/15 text-[#363535] text-[16px]"
                >
                  {VEHICLES.map((v) => (
                    <option key={v.id} value={`${v.year} ${v.fullTitle} (${v.price})`}>
                      {v.year} {v.fullTitle} — {v.price}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="inquiry-notes"
                  className="block font-['Geist:Medium'] font-medium text-[14px] text-[#363535] mb-1.5"
                >
                  Your Message or Offer
                </label>
                <textarea
                  id="inquiry-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ask about price negotiation, financing, trade-in, or delivery options..."
                  className="w-full p-4 rounded-[16px] bg-white border border-black/15 text-[#363535] placeholder:text-[#363535]/45 text-[16px] resize-y"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <FoldSend
                  onSend={async () => {
                    const customMessage = `Hello Berlin Auto! My name is ${name || "a prospective buyer"}${contactInfo ? ` (${contactInfo})` : ""
                      }. I would like to discuss ${selectedCar}.${notes ? ` Message: ${notes}` : ""}`;
                    setSubmitted(true);
                    window.open(buildWhatsAppUrl(customMessage), "_blank", "noopener,noreferrer");
                  }}
                  label="Send on WhatsApp"
                  pendingLabel="Sending"
                  successLabel="Sent!"
                  retryLabel="Try again"
                  background="#363535"
                  color="#fafafa"
                  successColor="#8cd8b6"
                  errorColor="#f29b91"
                  width={235}
                  height={56}
                  radius={30}
                  foldDuration={480}
                  flightDuration={570}
                  resetDelay={1700}
                />

                {submitted && (
                  <p className="font-['Geist:Medium'] text-[14px] text-[#1c6b3a]">
                    Opening WhatsApp chat with {WHATSAPP_NUMBER_DISPLAY}...
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function SiteFooter({ onNavigateHome }: { onNavigateHome?: () => void }) {
  return (
    <footer id="socials" className="relative bg-white text-white overflow-x-clip">
      {/* White-on-white top seam: top ~13% of BERLIN AUTO sits over white, bottom ~87% over #363535 */}
      <div className="relative w-full bg-white text-center select-none overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 top-[13%] bg-[#363535]"
        />
        <p className="relative z-10 font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] font-extrabold text-[clamp(44px,14.2vw,204px)] leading-[0.88] tracking-tight text-white whitespace-nowrap">
          BERLIN AUTO
        </p>
      </div>

      <div className="relative z-10 -mt-px bg-[#363535] pt-10 sm:pt-16 pb-10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3.5">
              <img
                src={asset("332f3c3d81f29d94.webp")}
                alt="Berlin Auto emblem"
                className="w-[52px] h-[52px] object-contain"
              />
              <span className="font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] text-[24px] text-white">
                Berlin Auto
              </span>
            </div>
            <p className="mt-4 max-w-[340px] font-['Geist:Light'] font-light text-[16px] sm:text-[17px] leading-[1.4] text-white/80">
              Your trusted car dealership in Berlin. Curated luxury and performance vehicles inspected, warrantied, and priced transparently.
            </p>
            <a
              href={buildWhatsAppUrl(
                "Hello Berlin Auto! I'd like to speak with your team about your inventory."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-white text-[#363535] font-['Geist:Medium'] font-medium text-[15px] transition-transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#1da851]" />
              <span>WhatsApp: {WHATSAPP_NUMBER_DISPLAY}</span>
            </a>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] text-[18px] text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 font-['Geist:Regular'] text-[16px] text-white/80">
              <li>
                <a href="#collection" onClick={onNavigateHome} className="hover:text-white transition-colors">
                  Vehicles
                </a>
              </li>
              <li>
                <a href="#how-it-works" onClick={onNavigateHome} className="hover:text-white transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#about" onClick={onNavigateHome} className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" onClick={onNavigateHome} className="hover:text-white transition-colors">
                  Contacts
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] text-[18px] text-white">
              Berlin Showroom
            </h3>
            <ul className="mt-4 space-y-2.5 font-['Geist:Regular'] text-[16px] text-white/80">
              <li>Kurfürstendamm 182</li>
              <li>10707 Berlin, Germany</li>
              <li>Mon – Sat: 09:00 – 19:00</li>
              <li>
                <a href="mailto:hello@berlinauto.de" className="hover:text-white transition-colors">
                  hello@berlinauto.de
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] text-[18px] text-white">
              Socials
            </h3>
            <p className="mt-4 font-['Geist:Regular'] text-[15px] leading-[1.4] text-white/75">
              Follow daily arrivals, cold-start clips, and client handovers from our Berlin floor.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { label: "Instagram", href: "https://instagram.com" },
                { label: "TikTok", href: "https://tiktok.com" },
                { label: "YouTube", href: "https://youtube.com" },
                { label: "WhatsApp", href: buildWhatsAppUrl("Hello Berlin Auto!") },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-white/10 border border-white/15 font-['Geist:Medium'] text-[14px] text-white hover:bg-white/20 transition-colors"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 font-['Geist:Regular'] text-[14px] text-white/65">
          <p>© {new Date().getFullYear()} Berlin Auto GmbH. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#about" onClick={onNavigateHome} className="hover:text-white transition-colors">
              Warranty Terms
            </a>
            <a href="#contact" onClick={onNavigateHome} className="hover:text-white transition-colors">
              Privacy & Imprint
            </a>
          </div>
        </div>
      </div>
      </div>
    </footer>
  );
}

function VehicleDetailPage({
  vehicle,
  onBack,
  onSelectVehicle,
}: {
  vehicle: Vehicle;
  onBack: () => void;
  onSelectVehicle: (v: Vehicle) => void;
}) {
  const otherVehicles = useMemo(
    () => VEHICLES.filter((v) => v.id !== vehicle.id).slice(0, 2),
    [vehicle.id]
  );

  const specs = [
    { label: "Year", value: vehicle.year },
    { label: "Mileage", value: vehicle.mileage },
    { label: "Engine", value: vehicle.engine },
    { label: "Power", value: vehicle.horsepower },
    { label: "Transmission", value: vehicle.transmission },
    { label: "Drivetrain", value: vehicle.drivetrain },
    { label: "Fuel / System", value: vehicle.fuel },
    { label: "Body Style", value: vehicle.bodyType },
    { label: "Exterior Color", value: vehicle.exteriorColor },
    { label: "Interior Trim", value: vehicle.interiorColor },
    { label: "Showroom", value: vehicle.location },
    { label: "VIN Reference", value: vehicle.vinCode },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <SiteHeader variant="solid" onNavigateHome={onBack} />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#f3f5f6] text-[#363535] font-['Geist:Medium'] font-medium text-[15px] hover:bg-[#e6eaec] transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5M11 18l-6-6 6-6" />
            </svg>
            <span>Back to Collection</span>
          </button>

          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#e9f8ef] text-[#176634] font-['Geist:Medium'] text-[14px]">
            <span className="w-2 h-2 rounded-full bg-[#25D366]" />
            Available in Berlin Showroom
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <div className="relative rounded-[30px] bg-white border border-black/[0.08] p-6 sm:p-10 aspect-[16/10] flex items-center justify-center overflow-hidden shadow-[0_12px_36px_rgba(0,0,0,0.04)]">
              <img
                src={vehicle.image}
                alt={`${vehicle.year} ${vehicle.fullTitle}`}
                className={`w-full h-full object-contain ${vehicle.blendMultiply ? "mix-blend-multiply" : ""
                  }`}
              />
            </div>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {[
                { k: "Model Year", v: vehicle.year },
                { k: "Odometer", v: vehicle.mileage },
                { k: "Output", v: vehicle.horsepower },
                { k: "Drivetrain", v: vehicle.drivetrain },
              ].map((item) => (
                <div
                  key={item.k}
                  className="rounded-[22px] bg-[#f6f8f9] p-4 border border-black/[0.05]"
                >
                  <p className="font-['Geist:Regular'] text-[13px] text-[#363535]/70">{item.k}</p>
                  <p className="mt-1 font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] font-extrabold text-[20px] leading-tight text-[#363535]">
                    {item.v}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <h2 className="font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] font-extrabold text-[28px] sm:text-[34px] leading-[0.95] text-[#363535]">
                Vehicle Overview
              </h2>
              <p className="mt-4 font-['Geist:Regular'] text-[17px] sm:text-[19px] leading-[1.45] text-[#363535]/90">
                {vehicle.summary}
              </p>

              <h3 className="mt-8 font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] font-extrabold text-[24px] sm:text-[28px] leading-[0.95] text-[#363535]">
                Highlighted Features & Inspection
              </h3>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {vehicle.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 rounded-[18px] bg-[#f6f8f9] p-4 font-['Geist:Regular'] text-[15px] sm:text-[16px] text-[#363535]"
                  >
                    <span className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#363535] text-white shrink-0 text-[12px]">
                      <svg className="w-3 h-3" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5l3.5 3.5 7.5-8" />
                      </svg>
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-6 space-y-6">
            <div className="rounded-[30px] bg-[#363535] text-white p-7 sm:p-9 shadow-[0_22px_50px_rgba(54,53,53,0.18)]">
              <p className="font-['Geist:Medium'] text-[14px] uppercase tracking-wider text-white/70">
                {vehicle.brand} · Certified Berlin Stock
              </p>
              <h1 className="mt-2 font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] font-extrabold text-[32px] sm:text-[42px] leading-[0.94] text-white">
                {vehicle.fullTitle}
              </h1>

              <div className="mt-6 pb-6 border-b border-white/15 flex items-baseline justify-between gap-4">
                <div>
                  <p className="font-['Geist:Regular'] text-[14px] text-white/70">Guide Price</p>
                  <p className="mt-1 font-['Geist:Bold'] font-bold text-[38px] sm:text-[44px] leading-none text-white">
                    {vehicle.price}
                  </p>
                </div>
                <span className="px-3.5 py-1.5 rounded-full bg-white/12 text-white/90 font-['Geist:Medium'] text-[13px]">
                  Negotiable via WhatsApp
                </span>
              </div>

              <p className="mt-5 font-['Geist:Light'] font-light text-[16px] leading-[1.35] text-white/85">
                To purchase or reserve this {vehicle.fullTitle}, message our sales desk on WhatsApp at{" "}
                <strong className="font-['Geist:Medium'] text-white">{WHATSAPP_NUMBER_DISPLAY}</strong>{" "}
                to discuss final pricing, payment terms, and collection or delivery.
              </p>

              <a
                href={buildVehicleWhatsAppUrl(vehicle)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-3 w-full h-[60px] px-6 rounded-[30px] bg-[#25D366] text-[#0f2417] font-['Geist:Bold'] font-bold text-[18px] sm:text-[19px] shadow-lg transition-transform duration-200 hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-6 h-6 shrink-0" />
                <span>Buy via WhatsApp</span>
              </a>

              <p className="mt-3 text-center font-['Geist:Regular'] text-[13px] text-white/70">
                Opens WhatsApp with a pre-filled message to {WHATSAPP_NUMBER_DISPLAY}
              </p>
            </div>

            <div className="rounded-[30px] bg-[#f6f8f9] p-6 sm:p-8 border border-black/[0.06]">
              <h2 className="font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] font-extrabold text-[24px] sm:text-[28px] leading-[0.95] text-[#363535]">
                Technical Specifications
              </h2>
              <dl className="mt-5 divide-y divide-black/[0.08]">
                {specs.map((spec) => (
                  <div key={spec.label} className="py-3 flex items-center justify-between gap-4 text-[15px]">
                    <dt className="font-['Geist:Regular'] text-[#363535]/75">{spec.label}</dt>
                    <dd className="font-['Geist:Medium'] font-medium text-[#363535] text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <section className="mt-16 sm:mt-24 pt-12 border-t border-black/10">
          <div className="flex items-end justify-between gap-4 flex-wrap mb-8">
            <div>
              <p className="font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] text-[22px] text-[#363535]">
                More in Berlin
              </p>
              <h2 className="mt-1 font-['FONTSPRING_DEMO_-_Visby_CF_Extra_Bold:Regular'] font-extrabold text-[32px] sm:text-[42px] leading-[0.92] text-[#363535]">
                Explore other vehicles.
              </h2>
            </div>
            <button
              type="button"
              onClick={onBack}
              className="px-5 py-2.5 rounded-full bg-[#363535] text-white font-['Geist:Medium'] text-[15px] cursor-pointer hover:bg-[#1f1e1e] transition-colors"
            >
              View All Vehicles
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-10">
            {otherVehicles.map((v) => (
              <VehicleCard key={v.id} vehicle={v} onSelect={onSelectVehicle} />
            ))}
          </div>
        </section>
      </main>

      <SiteFooter onNavigateHome={onBack} />
    </div>
  );
}

function parseVehicleFromHash(): Vehicle | null {
  if (typeof window === "undefined") return null;
  const match = window.location.hash.match(/^#\/vehicle\/([^/?#]+)/);
  if (!match) return null;
  return VEHICLES.find((v) => v.id === match[1]) ?? null;
}

export default function App() {
  const [activeVehicle, setActiveVehicle] = useState<Vehicle | null>(() => parseVehicleFromHash());

  useEffect(() => {
    // Lightweight client-side deterrents against casual saving, image dragging, and scraping
    if (window.top && window.top !== window.self) {
      try {
        window.top.location.href = window.self.location.href;
      } catch {
        // Ignore cross-origin frame access error
      }
    }

    const onContextMenu = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT")) {
        return;
      }
      e.preventDefault();
    };

    const onDragStart = (e: DragEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.tagName === "IMG") {
        e.preventDefault();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;
      const key = e.key.toLowerCase();
      if (
        e.key === "F12" ||
        (mod && (key === "s" || key === "u")) ||
        (mod && e.shiftKey && (key === "i" || key === "j" || key === "c"))
      ) {
        e.preventDefault();
      }
    };

    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("dragstart", onDragStart);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("dragstart", onDragStart);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const matched = parseVehicleFromHash();
      setActiveVehicle(matched);
      if (matched) {
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const handleSelectVehicle = (vehicle: Vehicle) => {
    window.location.hash = `#/vehicle/${vehicle.id}`;
    setActiveVehicle(vehicle);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  const handleBackToCollection = () => {
    setActiveVehicle(null);
    if (window.location.hash.startsWith("#/vehicle/")) {
      window.history.pushState(null, "", "#collection");
    }
    requestAnimationFrame(() => {
      document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });
    });
  };

  if (activeVehicle) {
    return (
      <VehicleDetailPage
        vehicle={activeVehicle}
        onBack={handleBackToCollection}
        onSelectVehicle={handleSelectVehicle}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#363535]">
      <main>
        <HeroSection />
        <HowItWorksSection />
        <BrandLogoMarquee />
        <CollectionSection onSelectVehicle={handleSelectVehicle} />
        <AboutSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
