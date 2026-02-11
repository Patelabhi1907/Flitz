export const portfolioData = {
  "playpro-360": {
    id: "playpro-360",
    title: "PlayPro 360",
    tagline: "Building the digital infrastructure that connects modern athletes with world-class facilities in real-time.",
    client: "PlayPro 360",
    industry: "SportTech / SaaS",
    duration: "6 Months (MVP to Launch)",
    mainImage: "/images/po1.png",

    challenge: {
      title: "The Fragmented Field",
      description: "The recreational sports industry was suffering from a digital disconnect. Players struggled to find open courts or worthy opponents, relying on chaotic WhatsApp groups and phone calls. Conversely, facility owners were trapped in 1990s-era operations—managing bookings via spreadsheets, facing last-minute cancellations, and lacking any meaningful data on their customers.",
      mission: "To engineer a dual-sided ecosystem that serves as a 'Digital Concierge' for players and an 'Operating System' for venue owners, eliminating friction and maximizing court utilization."
    },

    solution: {
      title: "A Unified Sports Ecosystem",
      description: "We didn't just build an app; we built a community engine. We architected PlayPro 360 as a comprehensive platform that merges social networking with logistical management.",
      pillars: [
        { title: "01. The Smart Booking Engine", text: "We replaced manual logs with a real-time, conflict-free booking system. Users can filter venues by sport (Padel, Cricket, Tennis), location, and surface type, securing a slot in 3 taps." },
        { title: "02. Algorithmic Matchmaking", text: "'No partner? No problem.' We developed a skill-based matchmaking algorithm that connects solo players with nearby matches that fit their skill level, fostering a competitive yet inclusive community." },
        { title: "03. SaaS for Business (B2B Portal)", text: "For facility owners, we built a robust dashboard offering dynamic pricing capabilities, membership management, and financial reporting, turning empty slots into revenue opportunities." },
        { title: "04. Gamification & Loyalty", text: "To drive retention, we integrated a global leaderboard system. Players track stats, earn badges, and climb rankings, turning every casual match into part of a larger career narrative." }
      ]
    },

    results: {
      title: "Game, Set, Scale",
      metrics: [
        "300% Increase in venue utilization for partner clubs",
        "< 2 Minutes Average time to find and book a court (down from 20+ mins)",
        "15,000+ Active monthly players within the first quarter",
        "Zero Double-bookings reported since launch"
      ]
    },

    techStack: [
      { label: "Mobile", value: "Flutter (for high-performance Cross-Platform deployment)" },
      { label: "Backend", value: "Node.js & Next.js (Scalable microservices)" },
      { label: "Real-Time", value: "Socket.io (For instant booking updates and chat)" },
      { label: "Database", value: "PostgreSQL (Transactional integrity) & Redis (Caching)" },
      { label: "Maps", value: "Google Maps API (Geolocation and routing)" }
    ],

    testimonial: {
      quote: "Flitz Interactive didn't just digitize our process; they understood the psychology of the player. PlayPro 360 isn't just a booking tool—it's the heartbeat of our local sports community.",
      author: "Founder, PlayPro 360"
    }
  },

  "vp-hrms": {
    id: "vp-hrms",
    title: "V&P HRMS Solution",
    tagline: "A comprehensive HR ecosystem that digitizes the employee lifecycle—from the first interview to the final exit interview.",
    client: "V&P HR Solutions",
    industry: "HR Tech / Enterprise SaaS",
    duration: "12 Months (Full Cycle Development)",
    mainImage: "/images/po2.png",
    challenge: {
      title: "Breaking the Paper Ceiling",
      description: "For many growing enterprises, Human Resources is a department buried under mountains of paperwork. V&P identified a critical bottleneck in the market: existing HR tools were either too expensive for mid-sized firms or too simple to handle complex compliance.",
      mission: "To build a Unified Command Center that eliminates the friction of spreadsheet-based management. The goal was to automate the \"boring stuff\"—payroll, attendance, and compliance—so HR professionals could focus on what actually matters: People and Culture."
    },
    solution: {
      title: "Total Talent Visibility",
      description: "We engineered a modular HRMS (Human Resource Management System) that acts as the single source of truth for an organization. By integrating Recruitment, Payroll, and Performance into one fluid interface, we removed data silos completely.",
      pillars: [
        { title: "01. Intelligent Applicant Tracking (ATS)", text: "We streamlined the hiring funnel. The system automatically parses resumes, ranks candidates based on keyword matching, and schedules interviews, reducing \"Time-to-Hire\" drastically." },
        { title: "02. One-Click Payroll Engine", text: "Complex calculations made simple. The system handles salary structures, tax deductions, and statutory compliance (PF, ESIC) automatically, generating payslips in bulk with a single click." },
        { title: "03. Employee Self-Service Portal (ESS)", text: "Empowerment through access. Employees can view their leave balances, download tax forms, and update personal details without ever emailing HR, reducing administrative overhead by 60%." },
        { title: "04. Geo-Fenced Attendance", text: "For the hybrid workforce. We integrated location-based check-ins, allowing field staff and remote workers to mark attendance securely via mobile, verified by GPS coordinates." }
      ]
    },
    results: {
      title: "Efficiency, Quantified",
      metrics: [
        "60% Reduction in administrative HR hours per week",
        "Zero Compliance errors in payroll processing since launch",
        "2x Faster candidate onboarding process",
        "100% Paperless document management for client companies"
      ]
    },
    techStack: [
      { label: "Frontend", value: "React JS (For a robust, enterprise-grade interface)" },
      { label: "Backend", value: "ERPNext (High-performance, secure logic layer)" },
      { label: "Security", value: "AES-256 Encryption (For sensitive employee data)" },
      { label: "Hosting", value: "Microsoft Azure (Enterprise cloud reliability)" }
    ],
    testimonial: {
      quote: "Flitz Interactive transformed our vision into a robust reality. We didn't just want software; we wanted a solution that understood the nuances of Indian labor laws and corporate workflows. They delivered exactly that.",
      author: "Director, V&P HR Solutions"
    }
  },

  "asiapex-erp": {
    id: "asiapex-erp",
    title: "Asiapex Core ERP",
    tagline: "Digitizing the Factory Floor. A bespoke Manufacturing ERP that unifies production, inventory, and global logistics for a leading infrastructure giant.",
    client: "Asiapex Industries Pvt. Ltd.",
    industry: "Heavy Manufacturing / Infrastructure",
    duration: "14 Months (Phased Rollout)",
    mainImage: "/images/po3.png",
    challenge: {
      title: "Scaling Beyond Spreadsheets",
      description: "Asiapex was growing faster than their systems could handle. As a premier exporter of industrial cable trays and gratings to 30+ countries, they were managing complex production cycles using fragmented tools—Excel for inventory, Tally for accounting, and manual logs for the factory floor. This led to \"Data Dark Spots.\" Sales teams didn't know exact stock levels, leading to over-commitment. Production managers struggled to forecast raw material requirements (Steel/Zinc), resulting in costly delays or warehousing waste. They needed a Single Source of Truth to synchronize their Ahmedabad factory with their global client base.",
      mission: "To build a custom ERP suite tailored to the specific nuances of metal fabrication and industrial exports."
    },
    solution: {
      title: "Precision Engineering for Data",
      description: "We didn't just digitize their documents; we digitized their logic. We built Asiapex Core, a custom ERP suite tailored to the specific nuances of metal fabrication and industrial exports.",
      pillars: [
        { title: "01. Dynamic Bill of Materials (BOM) Engine", text: "Standard ERPs couldn't handle the custom sizing of cable trays. We built a dynamic BOM calculator that automatically computes raw material needs (Steel sheets, Zinc coating thickness) based on the specific dimensions of a custom order, reducing material wastage by 15%." },
        { title: "02. Real-Time Inventory Control", text: "We implemented barcode scanning at every stage—from Raw Material Inward (Gate Entry) to Finished Goods Dispatch. The system now alerts procurement teams automatically when stock dips below \"Safe Levels.\"" },
        { title: "03. Export Documentation Automation", text: "Exporting to 30+ countries means 30+ types of paperwork. The system auto-generates Commercial Invoices, Packing Lists, and Certificates of Origin based on the destination country's regulations, cutting administrative time by 70%." },
        { title: "04. Production Tracking Dashboard", text: "A live \"Shop Floor\" view for management. They can see exactly which machine is running which order, track downtime, and measure OEE (Overall Equipment Effectiveness) in real-time." }
      ]
    },
    results: {
      title: "Efficiency in Motion",
      metrics: [
        "40% Reduction in raw material wastage due to precise BOM calculations",
        "20 Hours Saved per week on manual export documentation",
        "100% Visibility into order status for international clients",
        "3x Faster quotation turnaround time for sales teams"
      ]
    },
    techStack: [
      { label: "Backend", value: ".NET Core (Chosen for its stability in enterprise environments)" },
      { label: "Frontend", value: "React JS (For a responsive, data-dense dashboard)" },
      { label: "Database", value: "SQL Server (Handling millions of transactional records)" },
      { label: "Cloud", value: "Azure Hybrid (Secure cloud data with local factory caching)" },
      { label: "IoT Integration", value: "MQTT protocols for machine status monitoring" }
    ],
    testimonial: {
      quote: "In our industry, precision is everything. Flitz Interactive gave us a system that matches the quality of our products. We now have total control over our production line, from the raw steel to the final shipment.",
      author: "Director, Asiapex Industries"
    }
  },

  "grainz": {
    id: "grainz",
    title: "Grainz",
    tagline: "The Operating System for Modern Kitchens. A dual-sided digital ecosystem that connects restaurants with suppliers, automating procurement and maximizing margins in the high-pressure world of food service.",
    client: "Grainz",
    industry: "FoodTech / HoReCa",
    duration: "10 Months (Beta to Market Launch)",
    mainImage: "/images/po4.png",
    challenge: {
      title: "Kitchens Running on Chaos",
      description: "The food service industry operates on razor-thin margins, yet its backend processes are archaic. Chefs were spending hours every night manually counting stock on clipboards, ordering supplies via fragmented WhatsApp messages, and blindly accepting fluctuating food prices. The Disconnect: Restaurants lacked visibility into their true food costs, while Suppliers struggled to manage orders coming from dozens of different channels. There was no single digital bridge to optimize the transaction.",
      mission: "To transform procurement from a manual chore into a data-driven strategy."
    },
    solution: {
      title: "From Farm to Fork, Digitized",
      description: "We engineered Grainz as a comprehensive supply chain solution that serves two masters: the Restaurant (Buyer) and the Supplier (Seller).",
      pillars: [
        {
          title: "01. Dynamic Recipe Costing",
          text: "The system calculates the exact cost of every dish in real-time. If the price of tomatoes spikes, the system instantly updates the cost-per-plate, alerting the chef if their margin dips below the safety threshold."
        },
        {
          title: "02. The \"Best Price\" Engine",
          text: "We built a supplier marketplace where restaurants can compare prices for ingredients instantly. The platform ensures they get the best price for every article, every day, without negotiating manually."
        },
        {
          title: "03. AI-Driven Inventory",
          text: "Say goodbye to clipboards. We developed a mobile scanning feature that allows staff to audit inventory rapidly. The system predicts usage patterns and auto-generates purchase orders to prevent both stockouts and food waste."
        },
        {
          title: "04. Supplier Command Center",
          text: "For wholesalers and central kitchens, we built a portal to manage catalogs, receive standardized digital orders, and track deliveries, reducing order errors by near 100%."
        }
      ]
    },
    results: {
      title: "Fresh Results",
      metrics: [
        "15% Average reduction in food waste for partner restaurants",
        "10+ Hours saved per week for Head Chefs on administration",
        "22% Improvement in profit margins through dynamic costing",
        "100% Digital order accuracy between kitchens and suppliers"
      ]
    },
    techStack: [
      { label: "Frontend", value: "Next.js (High-performance web dashboard)" },
      { label: "Mobile", value: "React Native (For rapid on-site inventory scanning)" },
      { label: "Backend", value: "Node.js (Handling complex marketplace logic)" },
      { label: "Analytics", value: "Python / Pandas (For ingredient price trend forecasting)" }
    ],
    testimonial: {
      title: "Kitchen Revolution",
      quote: "Grainz has given us eyes in the back of our heads. We finally know exactly where every cent of our food cost is going. It's the most essential tool in our kitchen after the stove.",
      author: "Executive Chef, Partner Restaurant Group"
    }
  },
};
