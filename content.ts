import {
  Activity,
  Building2,
  Globe2,
  HeartPulse,
  Plane,
  ShieldCheck,
  ShoppingBag,
  Stethoscope,
  TowerControl,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type WhyCard = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type Vertical = {
  id: string;
  title: string;
  icon: LucideIcon;
  overview: string;
  painPoints: string[];
  opportunity: string[];
  targetPersonas: string[];
  valueProposition: string;
  outboundAngles: string[];
};

export type Account = {
  id: string;
  name: string;
  accent: string;
  accentClass: string;
  logo: string;
  whyItMatters: string;
  strongestInsight: string;
  commercialHypothesis: string;
  triggers: string[];
  storyAngles: string[];
  useCases: {
    title: string;
    businessProblem: string;
    elevenLabsAngle: string;
    whyItFits: string;
  }[];
  personas: string[];
  emails: {
    subject: string;
    body: string;
  }[];
};

export type CustomerStory = {
  company: string;
  title: string;
  link: string;
  industry: string;
  tags: string[];
  metrics: string[];
  summary: string;
  whyItMatters: string;
  outboundUse: string;
  targetFit: string[];
};

export type StoryInsight = {
  title: string;
  copy: string;
};

export const navItems = [
  { label: "Overview", href: "#overview" },
  { label: "Verticals", href: "#verticals" },
  { label: "Accounts", href: "#accounts" },
  { label: "Customer Stories", href: "#stories" },
  { label: "Summary", href: "#summary" },
];

export const heroBadges = [
  "Salesforce Enterprise BDR",
  "AI-native seller",
  "ANZ enterprise prospecting",
  "Financial services background",
];

export const whyCards: WhyCard[] = [
  {
    title: "Customer Experience",
    description:
      "Voice is becoming a frontline interface for service, support, and sales journeys where speed, trust, and natural interaction materially affect customer outcomes.",
    icon: ShieldCheck,
  },
  {
    title: "Operational Efficiency",
    description:
      "AI agents are moving beyond chat into real-time voice workflows that reduce manual load, triage repetitive volume, and create cleaner escalation paths for human teams.",
    icon: Activity,
  },
  {
    title: "Multilingual Scale",
    description:
      "Enterprises increasingly need scalable, natural, multilingual experiences for customers and employees, and ElevenLabs sits at the intersection of voice, agents, creators, and developers.",
    icon: Globe2,
  },
];

export const verticals: Vertical[] = [
  {
    id: "financial-services",
    title: "Financial Services",
    icon: Wallet,
    overview:
      "Financial institutions across ANZ are under pressure to modernise customer experience while reducing operational costs. Contact centres remain one of the largest operational expense categories for banks and insurers, particularly across servicing, claims, fraud, and collections.",
    painPoints: [
      "Long customer wait times",
      "High call centre operating costs",
      "Legacy IVR frustration",
      "Multilingual servicing challenges",
      "Claims and hardship processing inefficiencies",
      "Rising customer expectations around trust and speed",
    ],
    opportunity: [
      "Claims triage",
      "Loan servicing",
      "Fraud notifications",
      "Collections support",
      "Policy servicing",
      "Multilingual customer support",
    ],
    targetPersonas: [
      "CIO",
      "COO",
      "Head of Customer Experience",
      "Contact Centre Director",
      "Head of Digital Transformation",
      "GM Operations",
    ],
    valueProposition:
      "Many ANZ financial institutions are exploring how conversational AI can reduce pressure on customer support teams while improving servicing speed and accessibility. ElevenLabs enables enterprises to deploy natural-sounding AI voice agents capable of handling high-volume interactions across support, servicing, and claims workflows.",
    outboundAngles: [
      "Reducing contact centre load",
      "Scam and fraud response",
      "Verified outbound voice",
      "Multilingual support",
      "Hardship and collections triage",
    ],
  },
  {
    id: "healthcare",
    title: "Healthcare",
    icon: HeartPulse,
    overview:
      "Healthcare providers across ANZ are managing increasing patient demand, staffing shortages, and administrative complexity. Many healthcare interactions remain highly manual, particularly across appointment management, patient communication, and support services.",
    painPoints: [
      "Long patient wait times",
      "Administrative overload for staff",
      "Missed appointments and scheduling inefficiencies",
      "Limited after-hours support",
      "Multilingual communication challenges",
      "High inbound call volumes",
    ],
    opportunity: [
      "Appointment scheduling",
      "Patient reminders",
      "Post-discharge follow-up",
      "Prescription notifications",
      "Triage support",
      "Multilingual patient communication",
    ],
    targetPersonas: [
      "CIO",
      "Head of Digital Health",
      "Operations Director",
      "Patient Experience Lead",
      "Contact Centre Manager",
      "Transformation Lead",
    ],
    valueProposition:
      "Healthcare providers are increasingly exploring conversational AI to improve patient accessibility while reducing administrative workload. ElevenLabs enables organizations to deploy natural voice agents capable of handling high-volume patient interactions across scheduling, reminders, and support workflows.",
    outboundAngles: [
      "Reducing administrative burden",
      "Improving patient accessibility",
      "After-hours support automation",
      "Multilingual patient engagement",
      "Appointment optimisation",
    ],
  },
  {
    id: "retail-ecommerce",
    title: "Retail & E-Commerce",
    icon: ShoppingBag,
    overview:
      "Retailers are increasingly focused on improving customer experience while managing growing support volumes across online and omnichannel environments. AI-driven customer engagement is becoming a major competitive differentiator.",
    painPoints: [
      "High customer support volumes",
      "Cart abandonment",
      "Slow response times",
      "Seasonal staffing challenges",
      "Inconsistent customer experiences",
      "Growing omnichannel complexity",
    ],
    opportunity: [
      "Customer support",
      "Order tracking",
      "Returns and exchanges",
      "Loyalty program support",
      "Product recommendations",
      "Voice commerce experiences",
    ],
    targetPersonas: [
      "Chief Customer Officer",
      "Head of E-Commerce",
      "Digital Experience Director",
      "COO",
      "Contact Centre Lead",
      "Head of Customer Support",
    ],
    valueProposition:
      "As retailers continue investing in customer experience differentiation, conversational AI is emerging as a scalable way to improve support accessibility and operational efficiency. ElevenLabs enables brands to deploy natural voice experiences across customer support, engagement, and commerce workflows.",
    outboundAngles: [
      "AI-powered customer experience",
      "Reducing support backlog",
      "Voice commerce opportunities",
      "Scalable peak-period support",
      "Omnichannel engagement",
    ],
  },
  {
    id: "telecommunications",
    title: "Telecommunications",
    icon: TowerControl,
    overview:
      "Telecommunications providers manage some of the highest customer support volumes in ANZ. Customer expectations around response speed and service quality continue to rise, while telcos remain under pressure to improve operational efficiency.",
    painPoints: [
      "Extremely high inbound call volumes",
      "Long support wait times",
      "Customer churn",
      "Billing and servicing complexity",
      "Frustration with legacy IVR systems",
      "High operational support costs",
    ],
    opportunity: [
      "Billing support",
      "Plan management",
      "Technical troubleshooting",
      "Onboarding",
      "Outage communication",
      "Retention workflows",
    ],
    targetPersonas: [
      "COO",
      "Head of Customer Operations",
      "Customer Experience Director",
      "Contact Centre Executive",
      "CIO",
      "Digital Transformation Lead",
    ],
    valueProposition:
      "Telecommunications providers are increasingly evaluating conversational AI as a way to modernize customer support operations while improving service accessibility. ElevenLabs enables enterprises to deploy scalable, natural-sounding voice agents capable of handling high-volume customer interactions.",
    outboundAngles: [
      "Reducing customer wait times",
      "AI-powered support modernization",
      "Scaling support operations",
      "Improving retention experiences",
      "Replacing legacy IVR frustration",
    ],
  },
  {
    id: "travel-hospitality",
    title: "Travel & Hospitality",
    icon: Plane,
    overview:
      "Travel and hospitality organizations operate in highly customer-centric environments where responsiveness and service quality directly impact brand perception. Support demand is often highly seasonal and operationally intensive.",
    painPoints: [
      "Booking support overload",
      "Flight and travel disruptions",
      "Seasonal support spikes",
      "Multilingual customer servicing",
      "Long wait times during peak periods",
      "High staffing requirements",
    ],
    opportunity: [
      "Booking support",
      "Itinerary changes",
      "Travel notifications",
      "Loyalty servicing",
      "Hotel guest support",
      "Multilingual traveler assistance",
    ],
    targetPersonas: [
      "Chief Customer Officer",
      "Operations Director",
      "Head of Guest Experience",
      "Contact Centre Lead",
      "Digital Transformation Executive",
      "COO",
    ],
    valueProposition:
      "Travel and hospitality organizations are increasingly exploring conversational AI to improve responsiveness during high-volume support periods. ElevenLabs enables enterprises to deploy scalable voice agents capable of handling customer interactions across booking, servicing, and support workflows.",
    outboundAngles: [
      "Peak-period support scalability",
      "Multilingual traveler support",
      "Customer experience modernization",
      "Operational efficiency",
      "AI-powered guest engagement",
    ],
  },
];

export const accounts: Account[] = [
  {
    id: "westpac",
    name: "Westpac",
    accent: "#d71920",
    accentClass: "from-red-500/30 via-red-400/12 to-transparent",
    logo: "W",
    whyItMatters:
      "Westpac is actively trying to become easier to bank with across digital, branch, phone, and virtual channels. Its strategy focuses on seamless banking, NPS improvement, customer trust, fraud protection, and operational simplification.",
    strongestInsight:
      "Westpac has already invested in trust layers like SafeCall and customer journey transformation, which makes verified voice AI feel like a strategic extension rather than a cold new category.",
    commercialHypothesis:
      "If Westpac is serious about making phone and virtual banking feel easier, safer, and more scalable, ElevenLabs can sit inside fraud triage, verified outreach, virtual banking support, and banker productivity workflows where trust and natural interaction matter.",
    triggers: [
      "Seamless banking across branch, digital, and phone channels",
      "More than 15 critical customer journeys mapped across Australian operations",
      "Digital Banker rollout to approximately 20,000 employees",
      "SafeCall, SafeBlock, and Confirmation of Payee launched",
      "Fraud and scam protection is a major AI and automation priority",
      "Virtual Banking support via phone, video, and chat",
      "Indigenous Call Centre with translators",
      "Regional service centre and accessible banking investments",
    ],
    storyAngles: [
      "BFSI: faster customer resolution with ElevenAgents",
      "BFSI: multilingual conversational agents reducing ticket resolution time",
      "Government/accessibility: multilingual assistance across phone and web",
      "Enterprise support: natural AI agents for high-volume service environments",
    ],
    useCases: [
      {
        title: "Verified AI Voice Assistant for SafeCall-style outreach",
        businessProblem:
          "Customers are increasingly suspicious of calls due to scams, even when the outreach is legitimate.",
        elevenLabsAngle:
          "Deploy a natural-sounding AI voice agent for low-risk verified outreach such as appointment reminders, missing document follow-up, fraud education, and hardship support check-ins.",
        whyItFits:
          "This extends Westpac’s SafeCall investment into a scalable trusted communication layer.",
      },
      {
        title: "Fraud and scam triage voice agent",
        businessProblem:
          "Fraud and scam incidents are urgent, emotional, and often high volume.",
        elevenLabsAngle:
          "Use voice AI to help customers report fraud, lock cards or accounts, understand next steps, and route urgent matters to human specialists.",
        whyItFits:
          "It supports customer safety, faster triage, and more resilient service operations.",
      },
      {
        title: "Virtual Banking voice agent for regional customers",
        businessProblem:
          "Westpac is investing in regional banking access while scaling virtual support channels.",
        elevenLabsAngle:
          "Handle first-line enquiries, book banker appointments, route business versus retail needs, and provide multilingual assistance through a voice layer.",
        whyItFits:
          "It supports regional access without overloading branch or virtual teams.",
      },
      {
        title: "Banker call summarisation and next-best-action",
        businessProblem:
          "Digital Banker is being rolled out at scale, which increases the value of structured customer interaction capture.",
        elevenLabsAngle:
          "Use speech-to-text and summarisation to convert calls into clean notes, needs capture, risk flags, and follow-up actions.",
        whyItFits:
          "It improves productivity, continuity, compliance documentation, and service consistency.",
      },
    ],
    personas: [
      "Chief Customer Officer",
      "Chief Digital Officer",
      "Head of Customer Care",
      "Head of Fraud and Scams",
      "Head of Virtual Banking",
      "Head of Digital Banker / Banker Platforms",
      "GM Regional Banking",
      "Head of AI / Data / Transformation",
    ],
    emails: [
      {
        subject: "Voice AI idea tied to Westpac’s customer service strategy",
        body:
          "Hi [First Name],\n\nI was reading Westpac’s FY25 Annual Report and noticed the emphasis on becoming easier to bank with across branch, digital, phone and virtual channels.\n\nThe section that stood out was the focus on improving more than 15 critical customer journeys, alongside the rollout of Digital Banker to approximately 20,000 employees across Consumer and Business.\n\nGiven that phone remains such an important channel in banking, I thought there could be an interesting opportunity to explore AI voice agents across lower-risk, high-volume customer interactions.\n\nA few use cases that came to mind:\n- verified outbound calls for appointment reminders or document follow-up\n- fraud and scam triage before escalation to a specialist\n- regional banking support across phone and virtual channels\n- call summarisation into Digital Banker for cleaner customer context\n\nElevenLabs has been working with enterprises on natural, multilingual voice agents, including BFSI use cases focused on faster resolution and lower support friction.\n\nThought this may be relevant given Westpac’s focus on service, trust, and operating simplification.\n\nBest,\nDanusha",
      },
      {
        subject: "Thought on verified AI voice for scam and fraud support",
        body:
          "Hi [First Name],\n\nI noticed in Westpac’s FY25 report that SafeCall, SafeBlock and Confirmation of Payee are core parts of the bank’s approach to customer protection.\n\nSafeCall particularly stood out because it addresses one of the hardest problems in financial services: customers no longer knowing which calls they can trust.\n\nOne idea I thought may be worth exploring is a verified AI voice layer for lower-risk fraud and scam workflows, such as:\n- helping customers report suspected scams by phone\n- walking customers through immediate next steps\n- supporting SafeBlock education\n- routing urgent cases to specialists\n- making verified outbound follow-up calls after a scam report\n\nThe opportunity would not be to replace human fraud specialists, but to reduce initial friction, improve response speed, and provide customers with calm, consistent guidance in stressful moments.\n\nElevenLabs’ work with conversational voice agents in BFSI seems relevant here, especially where speed, trust and natural interaction matter.\n\nBest,\nDanusha",
      },
    ],
  },
  {
    id: "wesfarmers",
    name: "Wesfarmers",
    accent: "#25a56a",
    accentClass: "from-emerald-500/30 via-emerald-400/12 to-transparent",
    logo: "WF",
    whyItMatters:
      "Wesfarmers is compelling because it operates multiple high-volume consumer-facing businesses across Bunnings, Kmart, Target, Officeworks, Priceline, and Blackwoods, while AI, digitisation, and productivity are clearly strategic priorities.",
    strongestInsight:
      "The real unlock is portfolio breadth: one commercial relationship can ladder from retail service automation into pharmacy support, trade assistance, and internal enablement across multiple brands.",
    commercialHypothesis:
      "If Wesfarmers is pushing AI and omnichannel value creation across divisions, ElevenLabs can position voice AI as a reusable service layer for repetitive customer interactions, retail support, and employee guidance at group scale.",
    triggers: [
      "AI and productivity are board-level priorities",
      "Significant investment in digitisation and increasingly in AI",
      "AI expected to play a growing role in value creation",
      "Divisions increased use of data analytics and AI to digitise operations",
      "Omnichannel capabilities being developed across the Group",
      "OnePass driving incremental sales and engagement",
      "Retail media launched as a new revenue stream",
      "Cost of living and cost of doing business pressure create urgency around productivity",
    ],
    storyAngles: [
      "Retail/customer support: conversational agents for faster service",
      "Enterprise: multilingual voice agents for customer engagement",
      "Training: voice-enabled training modules",
      "Support automation: AI agents reducing support friction",
    ],
    useCases: [
      {
        title: "Bunnings Trade Support Voice Agent",
        businessProblem:
          "Trade and consumer store calls create repetitive, high-volume operational load.",
        elevenLabsAngle:
          "Automate stock checks, delivery ETAs, click and collect, trade order status, and account support with natural voice flows.",
        whyItFits:
          "It reduces store call pressure while improving responsiveness for trade customers.",
      },
      {
        title: "Bunnings DIY Project Assistant",
        businessProblem:
          "Customers often need lightweight project guidance before they are ready to buy.",
        elevenLabsAngle:
          "Offer an AI voice assistant for materials guidance, tool recommendations, and project planning questions.",
        whyItFits:
          "It extends the service experience beyond store team capacity and increases customer confidence.",
      },
      {
        title: "Kmart / Target Customer Support Automation",
        businessProblem:
          "Returns, shipping, order tracking, and loyalty support create persistent volume across value retail.",
        elevenLabsAngle:
          "Use voice AI to handle repetitive omnichannel service workflows with consistent tone and escalation logic.",
        whyItFits:
          "It supports scale and consistency while systems and processes converge.",
      },
      {
        title: "Officeworks Education and Tech Support Agent",
        businessProblem:
          "Education and tech buyers often need help across guidance, setup, and troubleshooting.",
        elevenLabsAngle:
          "Deploy voice support for school supply guidance, SMB procurement, printer troubleshooting, and Geeks2U triage.",
        whyItFits:
          "It aligns well with Officeworks’ education and technology focus.",
      },
      {
        title: "Priceline Pharmacy Call Automation",
        businessProblem:
          "Store teams carry repeated inbound volume around scripts, bookings, and local enquiries.",
        elevenLabsAngle:
          "Automate prescription status, vaccination bookings, repeat script reminders, and appointment scheduling.",
        whyItFits:
          "It supports store efficiency and customer accessibility inside Wesfarmers Health.",
      },
    ],
    personas: [
      "Leah Balter — Executive General Manager, OneDigital",
      "Rob Scott — Managing Director",
      "Michael Schneider — Managing Director, Bunnings",
      "Aleksandra Spaseska — Managing Director, Kmart Group",
      "Emily Amos — Managing Director, Wesfarmers Health",
      "Head of Customer Experience",
      "Head of Omnichannel",
      "Head of AI / Data / Digital",
      "Contact Centre Director",
    ],
    emails: [
      {
        subject: "AI voice opportunities across the Wesfarmers ecosystem",
        body:
          "Hi [First Name],\n\nI was reading Wesfarmers’ FY25 report and noticed the strong emphasis the Group is placing on AI, digitisation, and productivity initiatives across divisions.\n\nGiven the scale of customer interactions across Bunnings, Kmart, Officeworks and Priceline, I thought it could be interesting to explore where conversational AI voice agents may help improve both customer experience and operational efficiency.\n\nA few ideas that came to mind:\n- Bunnings trade support automation\n- AI-powered order and delivery servicing\n- Priceline pharmacy call automation\n- Omnichannel customer support across OnePass\n- Internal store operations copilots\n\nAt ElevenLabs, we’re seeing enterprises increasingly explore natural voice AI as a scalable customer interaction layer — particularly in high-volume retail and service environments.\n\nWould be interested in sharing a few examples of what leading enterprises are experimenting with in this space.\n\nBest,\nDanusha",
      },
      {
        subject: "Thought on AI voice support for Bunnings trade customers",
        body:
          "Hi [First Name],\n\nI was reading the Wesfarmers FY25 report and noticed the continued focus on productivity initiatives and customer experience improvements across the Group.\n\nWith the scale of Bunnings’ store network and trade customer base, I imagine inbound support volume around stock availability, delivery ETAs, trade account servicing, click and collect, and installation queries is significant.\n\nOne area we’re seeing growing interest in is AI-powered voice agents that can handle repetitive customer interactions while still sounding highly natural and conversational.\n\nPotentially interesting use cases for Bunnings could include:\n- trade support voice agents\n- store call automation\n- AI DIY project assistants\n- multilingual customer support\n\nThought it may be relevant given the broader AI and digitisation priorities outlined in the annual report.\n\nBest,\nDanusha",
      },
      {
        subject: "AI voice opportunities across Priceline and pharmacy support",
        body:
          "Hi [First Name],\n\nI was reading Wesfarmers’ FY25 report and noticed the focus on accelerating growth within the Consumer segment of Wesfarmers Health.\n\nGiven the scale of Priceline Pharmacy’s network, I thought there may be interesting applications for conversational AI voice technology across customer servicing and pharmacy operations.\n\nParticularly around:\n- prescription status calls\n- vaccination bookings\n- store enquiries\n- appointment scheduling\n- after-hours support\n\nMany healthcare and retail organizations are exploring AI voice agents to improve accessibility while reducing administrative workload for store teams.\n\nAt ElevenLabs, we’re seeing strong interest in highly natural voice experiences that integrate directly into existing customer workflows.\n\nHappy to share a few examples if useful.\n\nBest,\nDanusha",
      },
    ],
  },
  {
    id: "csl",
    name: "CSL",
    accent: "#f34d4d",
    accentClass: "from-rose-500/30 via-white/10 to-transparent",
    logo: "CSL",
    whyItMatters:
      "CSL is a differentiated target because the strongest motion is not generic contact centre automation. It is voice AI for donor, patient, clinician, and employee experience across a global healthcare company operating in more than 100 countries.",
    strongestInsight:
      "CSL’s donor experience and plasma supply priorities create a commercially sharp entry point where voice AI can improve both human experience and supply-side efficiency.",
    commercialHypothesis:
      "If CSL is focused on donor experience, operational excellence, launch excellence, and global enablement, ElevenLabs can frame voice AI as a compliant experience layer for donor engagement, multilingual education, and field capability rather than a generic support bot.",
    triggers: [
      "Enduring patient impact in areas of high unmet medical need",
      "Operational excellence and transformative digital capabilities are strategic priorities",
      "Donor experience is a named focus",
      "Plasma supply is mission-critical to therapies",
      "Collection efficiency and unit acquisition cost are key metrics",
      "Cost per litre of plasma reduction matters",
      "Global operations create multilingual education, training, and support needs",
      "Commercial and medical functions are being combined across Behring and Vifor",
    ],
    storyAngles: [
      "Healthcare: clinical documentation improvement with real-time AI transcription",
      "Healthcare: multilingual health screening and member engagement",
      "Training: voice-enabled training modules",
      "Enterprise security: voice-enabled AI agents with enterprise-grade scalability",
    ],
    useCases: [
      {
        title: "Plasma Donor Engagement Voice Agent",
        businessProblem:
          "Donor experience is strategically important and plasma supply is essential to therapy production.",
        elevenLabsAngle:
          "Support appointment reminders, eligibility education, post-donation check-ins, reactivation, and multilingual donor support.",
        whyItFits:
          "It directly supports donor experience, plasma volume, and operational efficiency.",
      },
      {
        title: "Donor Health Awareness Voice Program",
        businessProblem:
          "Health awareness and donor wellbeing require accessible communication at scale.",
        elevenLabsAngle:
          "Deliver approved educational content as natural voice experiences before or after donation across regions and languages.",
        whyItFits:
          "It aligns with donor wellbeing and health equity goals.",
      },
      {
        title: "Patient Education Voice Content for Rare Diseases",
        businessProblem:
          "Patients with rare and serious conditions need accessible, confidence-building education.",
        elevenLabsAngle:
          "Convert approved patient education content into natural voice experiences for conditions such as HAE, haemophilia, immunodeficiency, and rare renal diseases.",
        whyItFits:
          "It supports patient experience without requiring every education touchpoint to be manual.",
      },
      {
        title: "Medical Affairs and Field Team Training Simulations",
        businessProblem:
          "Launch excellence and the combination of commercial and medical functions increase the need for scalable training.",
        elevenLabsAngle:
          "Create voice-enabled simulations for clinician conversations, objection handling, patient scenarios, and compliance-safe messaging.",
        whyItFits:
          "It strengthens capability across commercialisation and employee enablement.",
      },
      {
        title: "Clinical Documentation and Visit Summarisation",
        businessProblem:
          "Global trials and medical engagement create documentation burden and knowledge capture challenges.",
        elevenLabsAngle:
          "Use real-time transcription and summarisation to support structured documentation where appropriate and compliant.",
        whyItFits:
          "It improves productivity, consistency, and knowledge flow.",
      },
    ],
    personas: [
      "Chief Digital Officer",
      "Chief Operating Officer",
      "Head of Donor Experience",
      "Head of CSL Plasma Operations",
      "Head of Patient Experience",
      "Head of Medical Affairs",
      "Head of Commercial Excellence",
      "Head of Learning & Development",
      "Head of Digital Health / Innovation",
    ],
    emails: [
      {
        subject: "Voice AI idea for CSL donor experience",
        body:
          "Hi [First Name],\n\nI was reading CSL’s FY25 Annual Report and noticed how central donor experience is to CSL’s strategy, particularly around improving donor safety, wellbeing, health equity and the donation process.\n\nGiven CSL’s focus on donor experience and operational excellence, I thought there could be an interesting role for AI voice agents across the donor journey:\n\n- appointment reminders and rebooking\n- donor eligibility education\n- post-donation check-ins\n- donor reactivation campaigns\n- multilingual donor support\n- health awareness messages aligned to CSL’s donor experience goals\n\nElevenLabs has worked with healthcare and enterprise teams on natural voice agents, multilingual engagement and clinical documentation workflows.\n\nThought this could be relevant to CSL’s goal of improving donor experience while scaling plasma collection more efficiently.\n\nBest,\nDanusha",
      },
    ],
  },
];

export const customerStories: CustomerStory[] = [
  {
    company: "Klarna",
    title: "Klarna reduces Time to Resolution by 10X with ElevenAgents",
    link: "https://elevenlabs.io/blog/zingage",
    industry: "Financial Services / Consumer Finance",
    tags: [
      "BFSI",
      "Voice Agents",
      "Customer Support",
      "10x Faster Resolution",
      "Human Escalation",
      "Enterprise Scale",
    ],
    metrics: ["10x faster resolution", "35M US customers"],
    summary:
      "Klarna launched a voice AI agent built with ElevenAgents as the first line of phone support in the United States, designed for informational requests like product guidance, payment status, and next steps while preserving seamless escalation to human agents.",
    whyItMatters:
      "This is the strongest proof point for Westpac. Klarna shows how ElevenAgents can sit at the front line of financial services phone support, resolve routine queries faster, reduce queues, and still preserve human escalation for sensitive or complex situations.",
    outboundUse:
      "Given Westpac’s focus on safer, more personalised banking experiences across phone and digital channels, Klarna provides a relevant example of how voice AI can handle high-volume informational calls while escalating sensitive issues to human specialists.",
    targetFit: ["Westpac", "Wesfarmers", "Financial Services", "High-Volume Support"],
  },
  {
    company: "Revolut",
    title: "Revolut selects ElevenLabs Agents to bolster customer support",
    link: "https://elevenlabs.io/blog/revolut-elevenlabs-agents",
    industry: "Financial Services / Digital Banking",
    tags: [
      "BFSI",
      "Multilingual",
      "8x Faster Resolution",
      "99.7% Call Success",
      "31+ Languages",
      "PCI / Zero Retention",
      "Enterprise Voice Support",
    ],
    metrics: ["8x lower time to resolution", "99.7% call success", "31+ languages"],
    summary:
      "Revolut deployed ElevenLabs Agents across the UK and Europe, scaled first-phase coverage to more than 4 million customers, and used native-quality multilingual voice agents for live calls, language switching, FAQs, account-specific responses, disputes, and chargebacks.",
    whyItMatters:
      "This is highly relevant for Westpac because it proves ElevenLabs can support regulated financial services environments with multilingual voice agents, secure orchestration, compliance requirements, and high call success rates.",
    outboundUse:
      "Westpac is already investing in fraud protection, virtual banking and customer support across phone, video and chat. Revolut shows how ElevenLabs can deliver secure, multilingual, real-time voice support in a financial services context while maintaining control, compliance and escalation.",
    targetFit: ["Westpac", "Financial Services", "Regulated Enterprise", "Multilingual Support"],
  },
  {
    company: "eDreams ODIGEO",
    title: "eDreams ODIGEO scales agentic AI with ElevenLabs to power conversational travel",
    link: "https://elevenlabs.io/blog/edreams-odigeo",
    industry: "Travel / Subscription / Customer Support",
    tags: [
      "Travel",
      "Multilingual",
      "Agentic AI",
      "Voice Agents",
      "Intent Recognition",
      "Intelligent Handoff",
      "Double-Digit Resolution Improvement",
    ],
    metrics: [
      "5 core languages",
      "Double-digit resolution velocity improvement",
      "Double-digit transfer rate reduction",
      "7.8M+ Prime members",
    ],
    summary:
      "eDreams ODIGEO uses ElevenAgents to support customer support and conversational travel experiences, replacing rigid phone-tree interactions with natural language voice agents built for autonomous intent recognition, intelligent handoff, and rapid global expansion.",
    whyItMatters:
      "This is the strongest proof point for the Travel & Hospitality vertical. It shows how ElevenLabs can move companies beyond rigid IVR and phone trees into natural, intent-aware voice agents that reduce transfer rates and improve resolution speed.",
    outboundUse:
      "For Qantas, Flight Centre, Virgin Australia or large hospitality groups, eDreams ODIGEO is a strong proof point for using conversational voice agents to support booking queries, itinerary changes, disruption support, loyalty servicing and multilingual traveller assistance.",
    targetFit: [
      "Travel & Hospitality",
      "Qantas",
      "Virgin Australia",
      "Flight Centre",
      "Accor",
      "High-Volume Travel Support",
    ],
  },
];

export const storyInsights: StoryInsight[] = [
  {
    title: "Westpac → Klarna + Revolut",
    copy:
      "Klarna and Revolut provide relevant BFSI proof points for using ElevenAgents as a first-line voice support layer. Both stories support the idea that Westpac could explore verified AI voice support across routine banking queries, fraud/scam triage, multilingual servicing, and escalation-led customer care.",
  },
  {
    title: "Wesfarmers → Klarna + eDreams",
    copy:
      "Wesfarmers’ retail brands operate high-volume customer support environments where speed, handoff quality, and operational efficiency matter. Klarna and eDreams show how voice agents can handle routine support while preserving human teams for higher-value or more complex cases.",
  },
  {
    title: "CSL → Revolut + eDreams",
    copy:
      "CSL’s opportunity is less traditional customer support and more global engagement across donors, patients, clinicians and field teams. Revolut and eDreams demonstrate multilingual, low-latency voice at enterprise scale — useful proof points for donor engagement, education and global support workflows.",
  },
];

export const summaryCards = [
  "Annual report research",
  "Strategic trigger identification",
  "Use-case mapping",
  "Persona-based targeting",
  "Personalised outbound execution",
];

export const metrics = [
  {
    label: "Target verticals mapped",
    value: "5",
    icon: Building2,
  },
  {
    label: "Strategic account deep-dives",
    value: "3",
    icon: Stethoscope,
  },
  {
    label: "Mock outbound sequences",
    value: "6",
    icon: Globe2,
  },
];
