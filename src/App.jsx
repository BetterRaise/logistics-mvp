import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  BadgeCheck,
  BellRing,
  CalendarClock,
  Camera,
  CheckCircle2,
  ChevronRight,
  Clock3,
  CreditCard,
  DollarSign,
  FileCheck2,
  Filter,
  LockKeyhole,
  LogOut,
  Mail,
  MapPinned,
  Navigation,
  PackageCheck,
  PhoneCall,
  Plus,
  PlugZap,
  Route,
  Search,
  Settings,
  ShieldCheck,
  Smartphone,
  ThermometerSnowflake,
  Truck,
  Upload,
  UserCheck,
  Warehouse,
} from "lucide-react";

const shipperLoads = [
  {
    id: "LD-1048",
    commodity: "Mixed vegetables",
    equipment: "Reefer 53'",
    temp: "34°F - 38°F",
    origin: "Salinas, CA",
    destination: "Jersey City, NJ",
    pickup: "May 28, 2026 · 08:00-12:00",
    delivery: "May 31, 2026 · 07:00",
    rate: "$6,850",
    status: "Driver assigned",
    tracking: "Live tracking pending pickup",
    docs: "Rate confirmation signed",
    risk: "Low",
  },
  {
    id: "LD-1052",
    commodity: "Apparel pallets",
    equipment: "Dry van 53'",
    temp: "Ambient",
    origin: "Vancouver, BC",
    destination: "Toronto, ON",
    pickup: "May 29, 2026 · 13:00",
    delivery: "Jun 2, 2026 · 09:00",
    rate: "CAD $4,900",
    status: "Open",
    tracking: "Waiting for verified carrier",
    docs: "Missing pickup instructions",
    risk: "Medium",
  },
];

const availableLoads = [
  {
    id: "MKT-8841",
    commodity: "Apples",
    route: "Yakima, WA → Mississauga, ON",
    miles: "2,310 mi",
    equipment: "Reefer 53'",
    temp: "32°F - 36°F",
    pickup: "Tomorrow · 10:00",
    delivery: "4 days transit",
    rate: "$7,250",
    payout: "ACH within 2-3 business days after clean POD",
    requirements: ["Reefer validation", "Cargo insurance", "ELD tracking", "Clean trailer photos"],
    match: 96,
  },
  {
    id: "MKT-8847",
    commodity: "Auto parts",
    route: "Detroit, MI → Dallas, TX",
    miles: "1,190 mi",
    equipment: "Dry van 53'",
    temp: "Ambient",
    pickup: "May 29 · 14:00",
    delivery: "2 days transit",
    rate: "$3,600",
    payout: "ACH within 2-3 business days after clean POD",
    requirements: ["Active MC", "Cargo insurance", "Dock appointment required"],
    match: 88,
  },
  {
    id: "MKT-8853",
    commodity: "Frozen bakery",
    route: "Calgary, AB → Winnipeg, MB",
    miles: "825 km",
    equipment: "Reefer 53'",
    temp: "-10°C",
    pickup: "May 30 · 06:00",
    delivery: "Next day",
    rate: "CAD $2,750",
    payout: "EFT within 2-3 business days after clean POD",
    requirements: ["Canadian safety fitness", "Reefer temp logs", "ELD tracking"],
    match: 91,
  },
];

const complianceSteps = [
  {
    id: "identity",
    title: "Identity, business profile, and liveness",
    status: "complete",
    icon: Camera,
    details: ["Government ID front/back", "Selfie match and liveness check", "Legal name, DBA, physical address, mailing address", "Phone, email, device, and IP risk screening"],
    futureApi: "Persona / Stripe Identity / Veriff / Onfido + internal fraud graph",
  },
  {
    id: "cdl",
    title: "CDL class, endorsements, and restrictions",
    status: "complete",
    icon: ShieldCheck,
    details: ["CDL number, state of issue, class, expiration date", "Endorsements: T, N, H, X where required", "Restrictions and disqualifications review", "ELDT proof for first CDL, upgrades, passenger, school bus, or hazmat"],
    futureApi: "State MVR/CDLIS vendors + FMCSA Training Provider Registry references",
  },
  {
    id: "medical",
    title: "Medical certification and fitness to drive",
    status: "review",
    icon: ThermometerSnowflake,
    details: ["Medical Examiner's Certificate / DOT medical card", "CDLIS medical status and certificate expiration", "Medical variance documentation when present", "Expiration alerts before driver becomes not medically certified"],
    futureApi: "CDLIS MVR through state-approved providers + OCR/manual review",
  },
  {
    id: "driver_qualification_file",
    title: "Driver qualification file",
    status: "pending",
    icon: FileCheck2,
    details: ["Driver application and employment/contractor history", "Previous employer safety performance history for prior 3 years", "Road test certificate or accepted CDL equivalent", "Annual certification of violations and annual review workflow"],
    futureApi: "FMCSA Safety Planner workflow + DQF document storage",
  },
  {
    id: "mvr_safety",
    title: "MVR, PSP, and safety history",
    status: "review",
    icon: AlertTriangle,
    details: ["MVR from every state where licensed in the past 3 years", "Initial MVR placed in file within 30 days of onboarding", "Annual MVR pull and disqualification review", "Crash, inspection, citation, and out-of-service history"],
    futureApi: "State MVR providers / PSP-style reports / FMCSA SMS where available",
  },
  {
    id: "drug_alcohol",
    title: "Drug and alcohol program + Clearinghouse",
    status: "pending",
    icon: UserCheck,
    details: ["Driver consent for Clearinghouse query", "Pre-employment full query result before dispatch", "Pre-employment drug test and random testing pool enrollment", "Owner-operator C/TPA designation and return-to-duty tracking if applicable"],
    futureApi: "FMCSA Drug & Alcohol Clearinghouse + C/TPA integrations",
  },
  {
    id: "carrier_authority",
    title: "Carrier authority and operating status",
    status: "complete",
    icon: Warehouse,
    details: ["USDOT number and legal carrier entity", "MC/property authority for for-hire interstate freight", "MCS-150 status and biennial update recency", "New Entrant safety audit status and operating classification"],
    futureApi: "FMCSA SAFER / Licensing & Insurance / MCS-150 / Highway / RMIS",
  },
  {
    id: "insurance",
    title: "Insurance filings and certificates",
    status: "review",
    icon: FileCheck2,
    details: ["Public liability filing active in FMCSA L&I when required", "Cargo insurance certificate and coverage amount", "Reefer breakdown endorsement for temperature freight", "Policy dates, exclusions, certificate holder, and insurer/agent validation"],
    futureApi: "FMCSA Licensing & Insurance + RMIS / MyCarrierPackets / Highway / OCR review",
  },
  {
    id: "operating_credentials",
    title: "Operating credentials and tax registrations",
    status: "pending",
    icon: BadgeCheck,
    details: ["BOC-3 process agent filing where required", "Annual Unified Carrier Registration status", "IRP apportioned registration / cab card for interstate power units", "IFTA license/decals and state permits where lane-specific"],
    futureApi: "FMCSA L&I / UCR portal / IRP and IFTA state portals / permit vendors",
  },
  {
    id: "equipment",
    title: "Truck, trailer, and maintenance file",
    status: "complete",
    icon: Truck,
    details: ["Truck VIN, plate, unit number, registration, ownership/lease", "Trailer VIN, type, length, plate, registration", "Annual inspection report within prior 12 months", "Maintenance file, DVIR defect repair workflow, and roadside inspection follow-up"],
    futureApi: "Internal equipment database + OCR from registrations + inspection document review",
  },
  {
    id: "eld",
    title: "ELD, hours-of-service, and tracking consent",
    status: "pending",
    icon: Navigation,
    details: ["FMCSA-registered ELD or documented exemption", "HOS availability check before load claim", "Driver consent for load-level GPS/ETA sharing", "ELD packet, malfunction process, and 6-month record retention support"],
    futureApi: "Samsara / Motive / Geotab / Trucker Tools / FMCSA registered ELD list",
  },
  {
    id: "specialized_freight",
    title: "Specialized freight readiness",
    status: "review",
    icon: ThermometerSnowflake,
    details: ["Reefer unit make/model, service status, pre-cool proof, and temp logs", "Food-grade / sanitary transport and clean trailer photo workflow", "Hazmat H/X endorsement and TSA HME where applicable", "TWIC, oversize/overweight, port, or state permits when lane requires"],
    futureApi: "Temp telemetry / photo review / TSA HME validation references / permit vendors",
  },
  {
    id: "banking",
    title: "Tax profile, bank account, and payout controls",
    status: "review",
    icon: CreditCard,
    details: ["Signed W-9 for U.S. person/entity with legal name and TIN", "TIN/name validation before first payout", "Business bank account matching verified carrier entity", "ACH payout authorization, hold rules, factoring/noa checks"],
    futureApi: "IRS TIN Matching / Stripe Connect / Plaid / Modern Treasury / factoring verification",
  },
  {
    id: "fraud_monitoring",
    title: "Fraud, double-brokering, and ongoing monitoring",
    status: "review",
    icon: AlertTriangle,
    details: ["Entity, insurance, bank, email, phone, address, and device mismatch checks", "Authority age, lane pattern, claim history, cancellation history, and inspection trend review", "Load-specific risk score before claim approval", "Continuous expiry monitoring for CDL, medical, insurance, authority, UCR, inspections, and ELD connection"],
    futureApi: "FMCSA data + internal fraud rules + Highway / RMIS / carrier vetting partners",
  },
];

const shipmentTimeline = [
  ["Load posted", "Today 08:10", "done"],
  ["Verified driver matched", "Today 09:04", "done"],
  ["Pickup appointment confirmed", "Today 10:20", "done"],
  ["Arrived at pickup", "Tomorrow 07:45", "active"],
  ["BOL submitted", "Pending", "pending"],
  ["In transit", "Pending", "pending"],
  ["POD submitted", "Pending", "pending"],
  ["Payment released", "Pending", "pending"],
];

const integrations = [
  ["Authentication", "Google OAuth, email magic link, phone OTP", "Google OAuth / Clerk / Auth0"],
  ["Identity verification", "Driver selfie, government ID, liveness video", "Persona / Stripe Identity / Veriff"],
  ["Carrier compliance", "DOT/MC/NSC status, insurance, safety, fraud flags", "FMCSA, RMIS, Highway, MyCarrierPackets"],
  ["Maps + routing", "Pickup/delivery map, route, ETA, geofence events", "Google Maps / Mapbox / HERE"],
  ["Tracking", "ELD/mobile tracking, live status, temperature", "Samsara / Trucker Tools / Motive / Geotab"],
  ["Documents", "BOL, POD, rate con, receipts, claim photos", "S3/R2/Supabase Storage + OCR"],
  ["Payments", "ACH/EFT payouts after clean POD", "Stripe Connect / Plaid / Modern Treasury"],
  ["Notifications", "Pickup reminders, issue alerts, document requests", "Twilio / SendGrid / Resend / Firebase"],
  ["Support", "Urgent load issue flow and audit log", "Intercom / Zendesk / custom dispatch console"],
];

const statusStyles = {
  complete: "bg-[#E9F8F0] text-[#137B4B] border-[#BFEBD3]",
  review: "bg-[#FFF4DE] text-[#9A5D00] border-[#F6D696]",
  pending: "bg-[#F4F1ED] text-[#625A52] border-[#E4DED7]",
};

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function Badge({ children, tone = "slate" }) {
  const tones = {
    slate: "bg-[#F4F1ED] text-[#49423B] border-[#E4DED7]",
    blue: "bg-[#EEF6FF] text-[#1769AA] border-[#C9E3FF]",
    green: "bg-[#E9F8F0] text-[#137B4B] border-[#BFEBD3]",
    amber: "bg-[#FFF4DE] text-[#9A5D00] border-[#F6D696]",
    red: "bg-[#FFF0F0] text-[#B22222] border-[#FFC9C9]",
  };
  return <span className={cn("inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold", tones[tone])}>{children}</span>;
}

function Card({ children, className = "" }) {
  return <div className={cn("rounded-lg border border-[#E7E1DA] bg-white p-5 shadow-[0_10px_30px_rgba(17,17,17,0.04)]", className)}>{children}</div>;
}

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="mb-5">
      {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#FF385C]">{eyebrow}</p>}
      <h2 className="text-2xl font-black text-[#111111] md:text-3xl">{title}</h2>
      {text && <p className="mt-2 max-w-3xl text-sm leading-6 text-[#6B625A]">{text}</p>}
    </div>
  );
}

function Sidebar({ role, setRole, view, setView }) {
  const items = {
    shipper: [["overview", "Overview", Warehouse], ["post", "Post Load", Plus], ["tracking", "Tracking", MapPinned], ["documents", "Documents", FileCheck2], ["settings", "Settings", Settings]],
    driver: [["overview", "Overview", Truck], ["verification", "Verification", ShieldCheck], ["marketplace", "Load Market", Search], ["active", "Active Trip", Route], ["payments", "Payments", DollarSign]],
    admin: [["overview", "Control Room", ShieldCheck], ["queue", "Verification Queue", UserCheck], ["integrations", "Integrations", PlugZap], ["risk", "Risk Rules", AlertTriangle]],
  };

  return (
    <aside className="hidden min-h-screen w-72 border-r border-[#E7E1DA] bg-[#FBFAF8] p-5 lg:block">
      <div className="mb-8 flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-lg bg-[#111111] text-white"><Truck size={22} /></div>
        <div><p className="text-lg font-black text-[#111111]">DirectHaul</p><p className="text-xs font-medium text-[#756C64]">Verified freight MVP</p></div>
      </div>
      <div className="mb-6 rounded-lg border border-[#E7E1DA] bg-white p-1 shadow-sm">
        {[["shipper", "Shipper"], ["driver", "Driver"], ["admin", "Admin"]].map(([key, label]) => (
          <button key={key} onClick={() => { setRole(key); setView("overview"); }} className={cn("w-full rounded-md px-3 py-2 text-left text-sm font-bold transition", role === key ? "bg-[#111111] text-white shadow-sm" : "text-[#756C64] hover:bg-[#F4F1ED] hover:text-[#111111]")}>{label}</button>
        ))}
      </div>
      <nav className="space-y-1">
        {items[role].map(([key, label, Icon]) => (
          <button key={key} onClick={() => setView(key)} className={cn("flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-bold transition", view === key ? "bg-[#FF385C] text-white shadow-[0_8px_18px_rgba(255,56,92,0.2)]" : "text-[#625A52] hover:bg-white hover:text-[#111111]")}><Icon size={18} /> {label}</button>
        ))}
      </nav>
      <div className="mt-8 rounded-lg border border-[#E7E1DA] bg-white p-4 shadow-sm">
        <p className="text-sm font-black text-[#111111]">Core positioning</p>
        <p className="mt-2 text-xs leading-5 text-[#6B625A]">Verified direct shipper-to-driver/carrier freight with broker-grade compliance built into onboarding.</p>
      </div>
    </aside>
  );
}

function Topbar({ role, setRole, setView }) {
  return (
    <header className="sticky top-0 z-20 border-b border-[#E7E1DA] bg-white/90 px-4 py-3 backdrop-blur-xl lg:px-8">
      <div className="flex items-center justify-between gap-4">
        <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9B928A]">Prototype mode</p><h1 className="text-lg font-black text-[#111111] md:text-xl">{role === "shipper" ? "Shipper Workspace" : role === "driver" ? "Driver / Carrier Workspace" : "Compliance Control Room"}</h1></div>
        <div className="hidden max-w-md flex-1 items-center gap-2 rounded-full border border-[#E7E1DA] bg-[#FBFAF8] px-4 py-2 text-sm text-[#756C64] shadow-sm md:flex"><Search size={17} /><span>Search loads, docs, drivers, lanes</span></div>
        <div className="hidden items-center gap-2 md:flex"><button className="rounded-full border border-[#E7E1DA] px-3 py-2 text-sm font-bold text-[#49423B] hover:bg-[#F4F1ED]"><BellRing className="mr-2 inline" size={16} /> Alerts</button><button className="rounded-full bg-[#111111] px-3 py-2 text-sm font-bold text-white hover:bg-[#2C2C2C]"><LockKeyhole className="mr-2 inline" size={16} /> Future Google OAuth</button></div>
        <div className="flex gap-1 lg:hidden">{[["shipper", "S"], ["driver", "D"], ["admin", "A"]].map(([key, label]) => <button key={key} onClick={() => { setRole(key); setView("overview"); }} className={cn("h-9 w-9 rounded-full text-sm font-black", role === key ? "bg-[#111111] text-white" : "bg-[#F4F1ED] text-[#625A52]")}>{label}</button>)}</div>
      </div>
    </header>
  );
}

function LandingHero({ setRole, setView }) {
  return (
    <section className="overflow-hidden rounded-xl border border-[#1B1B1B] bg-[#111111] p-5 text-white shadow-[0_18px_45px_rgba(17,17,17,0.16)] md:p-7">
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <Badge tone="red">Verified direct freight</Badge>
          <h1 className="mt-4 max-w-4xl text-3xl font-black md:text-5xl">Direct shipper-to-carrier freight without skipping compliance.</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#D8D2CB]">Shippers post loads. Verified drivers and carriers claim work. The platform handles onboarding, insurance checks, authority checks, tracking, documents, issue escalation, and payment workflow.</p>
          <div className="mt-6 flex flex-wrap gap-3"><button onClick={() => { setRole("shipper"); setView("overview"); }} className="rounded-full bg-[#FF385C] px-5 py-3 text-sm font-black text-white hover:bg-[#E63152]">View shipper dashboard</button><button onClick={() => { setRole("driver"); setView("verification"); }} className="rounded-full bg-white px-5 py-3 text-sm font-black text-[#111111] hover:bg-[#F4F1ED]">View driver verification</button></div>
        </motion.div>
        <div className="grid gap-3 sm:grid-cols-2">
          {[[ShieldCheck, "Broker-grade onboarding", "Authority, insurance, equipment, ID, safety, fraud flags."], [MapPinned, "Live tracking layer", "ELD/mobile location, ETA, route status, temperature events."], [FileCheck2, "BOL/POD document flow", "Pickup proof, delivery proof, accessorials, issue photos."], [CreditCard, "Clean POD payout", "Release payment after docs clear and no claim is opened."]].map(([Icon, title, text]) => <div key={title} className="rounded-lg border border-white/10 bg-white/[0.07] p-4"><Icon className="mb-3 text-[#FFB3C1]" size={24} /><p className="font-black">{title}</p><p className="mt-1 text-xs leading-5 text-[#D8D2CB]">{text}</p></div>)}
        </div>
      </div>
    </section>
  );
}

function KPIGrid({ role }) {
  const data = role === "shipper" ? [["Open loads", "8", "2 need pickup instructions", Warehouse], ["Active shipments", "14", "11 tracking live", Route], ["Avg carrier match", "92%", "Verified pool only", BadgeCheck], ["Docs pending", "3", "POD/BOL review", FileCheck2]] : role === "driver" ? [["Verification", "29%", "4 complete, 10 open", ShieldCheck], ["Available matches", "23", "7 reefer lanes", Search], ["Active trip", "1", "Pickup tomorrow", Truck], ["Pending payout", "$4,250", "POD under review", DollarSign]] : [["Review queue", "18", "5 high priority", UserCheck], ["Blocked carriers", "4", "Fraud / insurance issues", AlertTriangle], ["Connected loads", "41", "Tracking active", Navigation], ["Docs to audit", "27", "BOL/POD/receipts", FileCheck2]];
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {data.map(([label, value, sub, Icon]) => (
        <Card key={label} className="group transition hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(17,17,17,0.08)]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-[#756C64]">{label}</p>
              <p className="mt-2 text-3xl font-black text-[#111111]">{value}</p>
              <p className="mt-1 text-xs font-medium text-[#756C64]">{sub}</p>
            </div>
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-[#FFF0F3] text-[#FF385C] transition group-hover:bg-[#FF385C] group-hover:text-white"><Icon size={21} /></div>
          </div>
        </Card>
      ))}
    </div>
  );
}

function Info({ label, value }) {
  return <div><p className="text-xs font-black uppercase tracking-wide text-[#9B928A]">{label}</p><p className="mt-1 font-bold text-[#2D2925]">{value}</p></div>;
}

function InfoBox({ icon: Icon, title, value }) {
  return <div className="rounded-lg border border-[#E7E1DA] bg-[#FBFAF8] p-4"><Icon className="mb-3 text-[#FF385C]" /><p className="text-xs font-black uppercase tracking-wide text-[#9B928A]">{title}</p><p className="mt-1 font-black text-[#111111]">{value}</p></div>;
}

function TaskCard({ icon: Icon, title, text, action, danger = false }) {
  return <div className="rounded-lg border border-[#E7E1DA] bg-white p-4 shadow-sm"><Icon className={cn("mb-3", danger ? "text-[#B22222]" : "text-[#FF385C]")} /><p className="font-black text-[#111111]">{title}</p><p className="mt-2 min-h-12 text-sm leading-6 text-[#6B625A]">{text}</p><button className={cn("mt-4 rounded-full px-4 py-2 text-sm font-black text-white", danger ? "bg-[#B22222]" : "bg-[#111111] hover:bg-[#2C2C2C]")}>{action}</button></div>;
}

function TrackingPanel() {
  return (
    <Card>
      <h3 className="text-lg font-black text-[#111111]">Live tracking placeholder</h3>
      <p className="mt-1 text-sm text-[#756C64]">This is where Mapbox/Google Maps + ELD/mobile tracking will render.</p>
      <div className="relative mt-5 h-80 overflow-hidden rounded-lg border border-[#E7E1DA] bg-[#F5F1EB]">
        <div className="absolute inset-0 opacity-70 [background-image:linear-gradient(#E2D9D0_1px,transparent_1px),linear-gradient(90deg,#E2D9D0_1px,transparent_1px)] [background-size:42px_42px]" />
        <div className="absolute left-[14%] top-[24%] h-3 w-3 rounded-full bg-[#111111] ring-4 ring-white" />
        <div className="absolute right-[17%] bottom-[22%] h-3 w-3 rounded-full bg-[#FF385C] ring-4 ring-white" />
        <div className="absolute left-[18%] top-[29%] h-[3px] w-[64%] origin-left rotate-[24deg] rounded-full bg-[#FF385C]" />
        <div className="absolute left-[48%] top-[47%] grid h-12 w-12 place-items-center rounded-full bg-[#111111] text-white shadow-xl"><Truck size={22} /></div>
        <div className="absolute bottom-4 left-4 right-4 rounded-lg bg-white/95 p-4 shadow-[0_10px_30px_rgba(17,17,17,0.12)] backdrop-blur">
          <div className="flex items-start gap-3">
            <MapPinned className="mt-1 text-[#FF385C]" size={24} />
            <div>
              <p className="font-black text-[#111111]">Map layer reserved</p>
              <p className="mt-1 max-w-md text-sm leading-6 text-[#6B625A]">Future: route polyline, truck marker, geofence events, ETA, temperature data, delay alerts.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-5 space-y-3">
        {shipmentTimeline.slice(0, 6).map(([label, time, status]) => (
          <div key={label} className="flex items-center gap-3">
            {status === "done" ? <CheckCircle2 className="text-[#137B4B]" size={18} /> : status === "active" ? <Clock3 className="text-[#FF385C]" size={18} /> : <Clock3 className="text-[#C8BFB7]" size={18} />}
            <div className="flex-1"><p className="text-sm font-bold text-[#2D2925]">{label}</p><p className="text-xs text-[#756C64]">{time}</p></div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function ShipperOverview() {
  return (
    <div className="space-y-6">
      <KPIGrid role="shipper" />
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <div className="mb-4 flex items-center justify-between gap-3">
            <div><h3 className="text-lg font-black text-[#111111]">Posted loads</h3><p className="text-sm text-[#756C64]">Manage open, assigned, and in-transit shipments.</p></div>
            <button className="rounded-full bg-[#FF385C] px-4 py-2 text-sm font-black text-white hover:bg-[#E63152]"><Plus className="mr-2 inline" size={16} />Post load</button>
          </div>
          <div className="divide-y divide-[#E7E1DA]">
            {shipperLoads.map((load) => (
              <div key={load.id} className="py-4 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div><p className="text-sm font-black text-[#111111]">{load.id} · {load.commodity}</p><p className="mt-1 text-sm text-[#6B625A]">{load.origin} → {load.destination}</p></div>
                  <Badge tone={load.status === "Open" ? "amber" : "green"}>{load.status}</Badge>
                </div>
                <div className="mt-4 grid gap-3 text-sm md:grid-cols-4"><Info label="Equipment" value={load.equipment} /><Info label="Pickup" value={load.pickup} /><Info label="Delivery" value={load.delivery} /><Info label="Rate" value={load.rate} /></div>
                <div className="mt-4 flex flex-wrap gap-2"><Badge tone="blue">{load.tracking}</Badge><Badge tone={load.docs.includes("Missing") ? "amber" : "green"}>{load.docs}</Badge><Badge tone={load.risk === "Low" ? "green" : "amber"}>Risk: {load.risk}</Badge></div>
              </div>
            ))}
          </div>
        </Card>
        <TrackingPanel />
      </div>
    </div>
  );
}

function PostLoadForm() {
  const fields = [["Commodity", "Mixed vegetables, apples, apparel, parts..."], ["Origin", "City, state/province, warehouse name"], ["Destination", "City, state/province, receiver name"], ["Pickup window", "Date and appointment window"], ["Delivery window", "Date and appointment window"], ["Equipment", "Dry van, reefer, flatbed, box truck"], ["Temperature", "Ambient / 34°F / -10°C"], ["Weight / pallets", "42,000 lb / 24 pallets"], ["Target rate", "$ / CAD"]];
  return (
    <Card>
      <SectionTitle eyebrow="Shipper" title="Post a verified load" text="This creates a structured load offer that only eligible verified drivers/carriers can claim." />
      <div className="grid gap-4 md:grid-cols-3">
        {fields.map(([label, placeholder]) => (
          <label key={label} className="block">
            <span className="mb-1 block text-sm font-bold text-[#49423B]">{label}</span>
            <input className="w-full rounded-lg border border-[#E7E1DA] bg-[#FBFAF8] px-4 py-3 text-sm outline-none transition focus:border-[#FF385C] focus:bg-white focus:ring-4 focus:ring-[#FF385C]/10" placeholder={placeholder} />
          </label>
        ))}
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <label className="block"><span className="mb-1 block text-sm font-bold text-[#49423B]">Pickup instructions</span><textarea className="min-h-28 w-full rounded-lg border border-[#E7E1DA] bg-[#FBFAF8] px-4 py-3 text-sm outline-none transition focus:border-[#FF385C] focus:bg-white focus:ring-4 focus:ring-[#FF385C]/10" placeholder="Appointment phone number, pickup number, check-in rules, trailer wash requirements..." /></label>
        <label className="block"><span className="mb-1 block text-sm font-bold text-[#49423B]">Delivery instructions</span><textarea className="min-h-28 w-full rounded-lg border border-[#E7E1DA] bg-[#FBFAF8] px-4 py-3 text-sm outline-none transition focus:border-[#FF385C] focus:bg-white focus:ring-4 focus:ring-[#FF385C]/10" placeholder="Receiver appointment process, dock rules, lumper process, POD instructions..." /></label>
      </div>
      <div className="mt-5 rounded-lg border border-dashed border-[#C8BFB7] bg-[#FBFAF8] p-5 text-center"><Upload className="mx-auto mb-2 text-[#9B928A]" /><p className="text-sm font-black text-[#2D2925]">Upload rate confirmation, product sheet, appointment docs</p><p className="mt-1 text-xs text-[#756C64]">Future: storage + virus scan + OCR parser.</p></div>
      <button className="mt-5 rounded-full bg-[#FF385C] px-5 py-3 text-sm font-black text-white hover:bg-[#E63152]">Publish to verified carrier pool</button>
    </Card>
  );
}

function DriverOverview() {
  const complete = complianceSteps.filter((s) => s.status === "complete").length;
  const progress = Math.round((complete / complianceSteps.length) * 100);
  return (
    <div className="space-y-6">
      <KPIGrid role="driver" />
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <h3 className="text-lg font-black text-[#111111]">Verification progress</h3>
          <p className="mt-1 text-sm text-[#756C64]">Complete onboarding before claiming restricted loads.</p>
          <div className="mt-5 h-3 rounded-full bg-[#F4F1ED]"><div className="h-3 rounded-full bg-[#FF385C]" style={{ width: `${progress}%` }} /></div>
          <p className="mt-2 text-sm font-bold text-[#49423B]">{progress}% complete</p>
          <div className="mt-5 divide-y divide-[#E7E1DA]">
            {complianceSteps.map((step) => (
              <div key={step.id} className="flex items-center justify-between gap-3 py-3">
                <div className="flex items-center gap-3"><step.icon className="text-[#FF385C]" size={18} /><p className="text-sm font-bold text-[#2D2925]">{step.title}</p></div>
                <span className={cn("rounded-full border px-2 py-1 text-[11px] font-black uppercase", statusStyles[step.status])}>{step.status}</span>
              </div>
            ))}
          </div>
        </Card>
        <LoadMarketplace compact />
      </div>
    </div>
  );
}

function ComplianceWorkflow() {
  return (
    <div className="space-y-5">
      <SectionTitle eyebrow="U.S. driver onboarding" title="Comprehensive U.S. driver and carrier verification" text="Drivers, carriers, and owner-operators cannot claim sensitive freight until individual qualifications, carrier authority, insurance, equipment, HOS, tax, payout, and fraud checks are completed." />
      {complianceSteps.map((step, idx) => (
        <Card key={step.id}>
          <div className="grid gap-5 lg:grid-cols-[0.7fr_1.1fr_0.7fr] lg:items-start">
            <div>
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-lg bg-[#FFF0F3] text-[#FF385C]"><step.icon size={21} /></div>
                <div><p className="text-xs font-black uppercase tracking-[0.18em] text-[#9B928A]">Step {idx + 1}</p><h3 className="font-black text-[#111111]">{step.title}</h3></div>
              </div>
              <span className={cn("mt-4 inline-flex rounded-full border px-3 py-1 text-xs font-black uppercase", statusStyles[step.status])}>{step.status}</span>
            </div>
            <div>
              <p className="mb-3 text-sm font-black text-[#2D2925]">Required information</p>
              <div className="grid gap-2 md:grid-cols-2">{step.details.map((d) => <div key={d} className="flex items-start gap-2 rounded-lg bg-[#FBFAF8] p-3 text-sm text-[#49423B]"><CheckCircle2 className="mt-0.5 shrink-0 text-[#137B4B]" size={16} /> {d}</div>)}</div>
            </div>
            <div className="rounded-lg border border-dashed border-[#C8BFB7] bg-[#FBFAF8] p-4">
              <p className="text-sm font-black text-[#2D2925]">Future integration</p>
              <p className="mt-2 text-sm leading-6 text-[#6B625A]">{step.futureApi}</p>
              <button className="mt-4 w-full rounded-full bg-white px-3 py-2 text-sm font-black text-[#111111] shadow-sm">Open third-party flow <ChevronRight className="inline" size={15} /></button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

function LoadMarketplace({ compact = false }) {
  return (
    <Card>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div><h3 className="text-lg font-black text-[#111111]">Verified load marketplace</h3><p className="text-sm text-[#756C64]">Only loads matching verified equipment/compliance profile are shown.</p></div>
        <div className="flex gap-2"><button className="rounded-full border border-[#E7E1DA] px-3 py-2 text-sm font-bold text-[#49423B] hover:bg-[#F4F1ED]"><Filter className="mr-2 inline" size={16} />Filter</button><button className="rounded-full border border-[#E7E1DA] px-3 py-2 text-sm font-bold text-[#49423B] hover:bg-[#F4F1ED]"><Search className="mr-2 inline" size={16} />Search</button></div>
      </div>
      <div className="space-y-3">
        {availableLoads.slice(0, compact ? 2 : 99).map((load) => (
          <div key={load.id} className="rounded-lg border border-[#E7E1DA] bg-white p-4 transition hover:border-[#FFB3C1] hover:bg-[#FFF9FA]">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div><p className="text-sm font-black text-[#111111]">{load.id} · {load.commodity}</p><p className="mt-1 text-sm text-[#6B625A]">{load.route}</p></div>
              <div className="text-right"><p className="text-xl font-black text-[#111111]">{load.rate}</p><p className="text-xs text-[#756C64]">{load.payout}</p></div>
            </div>
            <div className="mt-4 grid gap-3 text-sm md:grid-cols-5"><Info label="Miles" value={load.miles} /><Info label="Equipment" value={load.equipment} /><Info label="Temp" value={load.temp} /><Info label="Pickup" value={load.pickup} /><Info label="Delivery" value={load.delivery} /></div>
            <div className="mt-4 flex flex-wrap items-center gap-2"><Badge tone="green">{load.match}% match</Badge>{load.requirements.map((r) => <Badge key={r} tone="blue">{r}</Badge>)}</div>
            <button className="mt-4 rounded-full bg-[#111111] px-4 py-2 text-sm font-black text-white hover:bg-[#2C2C2C]">Claim load</button>
          </div>
        ))}
      </div>
    </Card>
  );
}

function ActiveTrip() {
  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
      <Card>
        <SectionTitle eyebrow="Driver" title="Active trip command center" text="After claiming a load, the driver gets instructions, appointment details, document tasks, support escalation, and tracking requirements." />
        <div className="grid gap-4 md:grid-cols-3"><InfoBox icon={PackageCheck} title="Load" value="MKT-8841 · Apples" /><InfoBox icon={Route} title="Route" value="Yakima, WA → Mississauga, ON" /><InfoBox icon={ThermometerSnowflake} title="Temperature" value="32°F - 36°F" /></div>
        <div className="mt-5 grid gap-4 md:grid-cols-2"><TaskCard icon={CalendarClock} title="Pickup appointment" text="Call shipper appointment desk. Confirm pickup #PU-5592. Arrive with clean reefer pre-cooled to 34°F." action="Mark appointment confirmed" /><TaskCard icon={Camera} title="Clean trailer proof" text="Upload 4 photos: front, back, floor, reefer unit. Required before BOL submission." action="Upload photos" /><TaskCard icon={FileCheck2} title="Submit BOL after pickup" text="Upload signed BOL, pallet count, weight, seal number, and loading temperature." action="Submit BOL" /><TaskCard icon={PhoneCall} title="Urgent support" text="Use for detention, rejected product, temp issue, breakdown, accident, or appointment conflict." action="Open urgent support" danger /></div>
      </Card>
      <TrackingPanel />
    </div>
  );
}

function DocumentsPage() {
  const docs = [["Rate confirmation", "Signed", "green"], ["Pickup instructions", "Uploaded", "green"], ["Clean trailer photos", "Required before pickup", "amber"], ["BOL", "Pending pickup", "slate"], ["Reefer temp logs", "Required for reefer loads", "amber"], ["POD", "Pending delivery", "slate"], ["Lumper receipt", "Optional", "slate"], ["Claim photos", "Only if issue", "slate"]];
  return (
    <Card>
      <SectionTitle eyebrow="Documents" title="Load document workflow" text="Every shipment needs an audit trail so shippers can trust direct freight without a traditional broker manually chasing everything." />
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">{docs.map(([name, status, tone]) => <div key={name} className="rounded-lg border border-[#E7E1DA] bg-[#FBFAF8] p-4"><FileCheck2 className="mb-3 text-[#FF385C]" /><p className="font-black text-[#111111]">{name}</p><div className="mt-3"><Badge tone={tone}>{status}</Badge></div></div>)}</div>
      <div className="mt-5 rounded-lg border border-dashed border-[#C8BFB7] bg-[#FBFAF8] p-5 text-center"><Upload className="mx-auto mb-2 text-[#9B928A]" /><p className="text-sm font-black text-[#2D2925]">Universal document uploader placeholder</p><p className="mt-1 text-xs text-[#756C64]">Future: document type detection, OCR, e-signatures, fraud checks, expiry reminders.</p></div>
    </Card>
  );
}

function VerificationQueue() {
  const rows = [["North Star Produce Logistics", "MC active, insurance pending", "Medium", "Review cert expiry"], ["FastLine Owner Operator", "New carrier authority", "High", "Manual fraud review"], ["Maple Reefer Transport", "Canada SFC uploaded", "Low", "Approve after bank match"], ["BlueRoute Trucking", "ELD not connected", "Medium", "Request tracking consent"]];
  return (
    <Card>
      <h3 className="text-lg font-black text-[#111111]">Verification queue</h3>
      <p className="mt-1 text-sm text-[#756C64]">Admin review for exceptions, high-value freight, fraud signals, and missing docs.</p>
      <div className="mt-5 divide-y divide-[#E7E1DA]">{rows.map(([name, status, risk, action]) => <div key={name} className="py-4 first:pt-0 last:pb-0"><div className="flex items-start justify-between gap-3"><div><p className="font-black text-[#111111]">{name}</p><p className="mt-1 text-sm text-[#6B625A]">{status}</p></div><Badge tone={risk === "High" ? "red" : risk === "Medium" ? "amber" : "green"}>{risk} risk</Badge></div><button className="mt-3 rounded-full bg-[#111111] px-3 py-2 text-sm font-black text-white hover:bg-[#2C2C2C]">{action}</button></div>)}</div>
    </Card>
  );
}

function IntegrationsMap() {
  return <Card><SectionTitle eyebrow="Architecture" title="Future API / vendor integration map" text="The MVP UI uses fake data now. These are the external systems this product will eventually connect to." /><div className="overflow-hidden rounded-lg border border-[#E7E1DA]"><table className="w-full border-collapse text-left text-sm"><thead className="bg-[#FBFAF8] text-xs uppercase tracking-wide text-[#756C64]"><tr><th className="p-4">Area</th><th className="p-4">What app needs</th><th className="p-4">Potential vendors/APIs</th></tr></thead><tbody>{integrations.map(([area, need, vendor]) => <tr key={area} className="border-t border-[#E7E1DA] align-top"><td className="p-4 font-black text-[#111111]">{area}</td><td className="p-4 text-[#6B625A]">{need}</td><td className="p-4 text-[#6B625A]">{vendor}</td></tr>)}</tbody></table></div></Card>;
}

function RiskRules() {
  const rules = [["Authority mismatch", "Carrier legal name does not match insurance or bank account", "Block claim"], ["New authority + high-value load", "New MC/DOT trying to claim expensive reefer freight", "Manual review"], ["Insurance expiry", "Certificate expires before delivery date", "Block until updated"], ["Tracking disabled", "Driver does not connect approved tracking source", "Restrict loads"], ["Reefer requirement", "Temperature freight requires reefer profile + temp log agreement", "Match filter"], ["Double-broker signal", "Different phone/email/name/bank/entity patterns", "Manual fraud review"]];
  return <Card><h3 className="text-lg font-black text-[#111111]">Risk rules</h3><p className="mt-1 text-sm text-[#756C64]">Rules decide who can claim which loads.</p><div className="mt-5 space-y-3">{rules.map(([name, desc, action]) => <div key={name} className="rounded-lg border border-[#E7E1DA] bg-[#FBFAF8] p-4"><div className="flex items-start gap-3"><AlertTriangle className="mt-1 text-[#9A5D00]" size={18} /><div><p className="font-black text-[#111111]">{name}</p><p className="mt-1 text-sm leading-6 text-[#6B625A]">{desc}</p><Badge tone="amber">{action}</Badge></div></div></div>)}</div></Card>;
}

function AdminOverview() { return <div className="space-y-6"><KPIGrid role="admin" /><div className="grid gap-6 xl:grid-cols-[1fr_1fr]"><VerificationQueue /><RiskRules /></div></div>; }
function PaymentsPage() { return <Card><SectionTitle eyebrow="Driver payouts" title="Payment workflow" text="Drivers get paid after clean delivery documents are accepted and no issue/claim is opened." /><div className="grid gap-4 md:grid-cols-3"><InfoBox icon={CreditCard} title="Bank status" value="ACH/EFT setup pending" /><InfoBox icon={Clock3} title="Payout timing" value="2-3 business days after clean POD" /><InfoBox icon={DollarSign} title="Pending payout" value="$4,250 under review" /></div><div className="mt-5 rounded-lg border border-[#E7E1DA] bg-[#FBFAF8] p-5"><p className="font-black text-[#111111]">Future payout controls</p><p className="mt-2 text-sm leading-6 text-[#6B625A]">Bank account verification, tax profile, payout hold rules, quick-pay fee option, dispute/claim hold, shipper payment status, and factoring partner support.</p></div></Card>; }
function SettingsPage() { return <Card><SectionTitle eyebrow="Account" title="Profile and access settings" text="Placeholder area for company profile, users, permissions, notification settings, and connected services." /><div className="grid gap-4 md:grid-cols-2"><TaskCard icon={Mail} title="Email login" text="Future: Google OAuth, magic link, and role-based access." action="Connect Google" /><TaskCard icon={Smartphone} title="Phone verification" text="Used for driver alerts, OTP login, pickup/delivery issue escalation." action="Verify phone" /><TaskCard icon={PlugZap} title="Connected services" text="Tracking, compliance, document storage, notifications, payment provider." action="Manage integrations" /><TaskCard icon={LogOut} title="Session controls" text="Future: active sessions, team permissions, security logs." action="Sign out" /></div></Card>; }

function MobileTabs({ role, view, setView }) {
  const items = role === "shipper" ? [["overview", "Home"], ["post", "Post"], ["tracking", "Track"], ["documents", "Docs"]] : role === "driver" ? [["overview", "Home"], ["verification", "Verify"], ["marketplace", "Loads"], ["active", "Trip"]] : [["overview", "Home"], ["queue", "Queue"], ["integrations", "APIs"], ["risk", "Risk"]];
  return <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-[#E7E1DA] bg-white/95 p-2 backdrop-blur lg:hidden"><div className="grid grid-cols-4 gap-1">{items.map(([key, label]) => <button key={key} onClick={() => setView(key)} className={cn("rounded-full py-2 text-xs font-black", view === key ? "bg-[#111111] text-white" : "text-[#756C64]")}>{label}</button>)}</div></div>;
}

export default function App() {
  const [role, setRole] = useState("shipper");
  const [view, setView] = useState("overview");

  const content = useMemo(() => {
    if (role === "shipper") {
      if (view === "overview") return <ShipperOverview />;
      if (view === "post") return <PostLoadForm />;
      if (view === "tracking") return <TrackingPanel />;
      if (view === "documents") return <DocumentsPage />;
      if (view === "settings") return <SettingsPage />;
    }
    if (role === "driver") {
      if (view === "overview") return <DriverOverview />;
      if (view === "verification") return <ComplianceWorkflow />;
      if (view === "marketplace") return <LoadMarketplace />;
      if (view === "active") return <ActiveTrip />;
      if (view === "payments") return <PaymentsPage />;
    }
    if (role === "admin") {
      if (view === "overview") return <AdminOverview />;
      if (view === "queue") return <VerificationQueue />;
      if (view === "integrations") return <IntegrationsMap />;
      if (view === "risk") return <RiskRules />;
    }
    return <ShipperOverview />;
  }, [role, view]);

  return (
    <div className="min-h-screen bg-[#F7F3EE] text-[#111111]">
      <div className="flex">
        <Sidebar role={role} setRole={setRole} view={view} setView={setView} />
        <main className="min-w-0 flex-1 pb-20 lg:pb-0">
          <Topbar role={role} setRole={setRole} setView={setView} />
          <div className="mx-auto max-w-7xl space-y-6 p-4 lg:p-8">
            {view === "overview" && <LandingHero setRole={setRole} setView={setView} />}
            {content}
          </div>
        </main>
      </div>
      <MobileTabs role={role} view={view} setView={setView} />
    </div>
  );
}
