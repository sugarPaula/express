// Marketing content for the public site.
// NOTE: stats and testimonials below are illustrative placeholders —
// replace with real figures and real customer quotes before launch.

export const SITE = {
  name: "SwiftExpress Delivery",
  url: "https://swiftexpress-nine.vercel.app",
  tagline: "Faster. Safer. Closer to You.",
  description:
    "Fast, tracked and insured parcel delivery. Send a parcel, follow it in real time, and find drop-off and pickup locations near you with SwiftExpress Delivery.",
  email: "hello@swiftexpress.example",
  phone: "+1 (555) 020-7788",
};

export type Feature = { icon: string; title: string; text: string };

export const trustBadges: Feature[] = [
  { icon: "⚡", title: "Fast transit", text: "Express and next-day options across the network." },
  { icon: "⌖", title: "Real-time tracking", text: "Follow every parcel from pickup to doorstep." },
  { icon: "🛡", title: "Insured shipping", text: "Cover for your valuables on every eligible parcel." },
  { icon: "🌍", title: "Wide coverage", text: "Nationwide delivery with international options." },
];

export type Stat = { value: string; label: string };

// Illustrative — replace with audited figures before launch.
export const stats: Stat[] = [
  { value: "2M+", label: "Parcels delivered" },
  { value: "98.7%", label: "On-time delivery" },
  { value: "220+", label: "Cities covered" },
  { value: "24/7", label: "Customer support" },
];

export type Step = { title: string; text: string };

export const steps: Step[] = [
  { title: "Book online", text: "Create a shipment in minutes and get an instant postage estimate." },
  { title: "We pick up", text: "Drop at a nearby location or schedule a doorstep pickup." },
  { title: "In transit", text: "Track live scans at every stage along the route." },
  { title: "Delivered", text: "Your parcel arrives safely — with proof of delivery." },
];

export type Service = { icon: string; title: string; text: string; href: string };

export const services: Service[] = [
  { icon: "⚡", title: "Express delivery", text: "Time-critical parcels moved at top speed with priority handling.", href: "/send" },
  { icon: "▣", title: "Standard parcel", text: "Reliable everyday delivery at a price that works for you.", href: "/send" },
  { icon: "🌏", title: "International", text: "Send parcels across borders with customs guidance built in.", href: "/send" },
  { icon: "▤", title: "Business shipping", text: "Volume rates, integrations and fulfilment for growing teams.", href: "/help" },
];

export const whyUs: Feature[] = [
  { icon: "⌖", title: "Real-time tracking", text: "Live status and email updates at every scan — no guessing where your parcel is." },
  { icon: "🛡", title: "Insured & protected", text: "Eligible parcels are covered, with secure handling end to end." },
  { icon: "⌂", title: "Doorstep pickup", text: "Skip the queue — schedule a pickup and we come to you." },
  { icon: "≡", title: "Transparent pricing", text: "Clear rates and no hidden fees. See the cost before you book." },
  { icon: "☎", title: "Dedicated support", text: "Real people ready to help by chat, email or phone." },
  { icon: "✦", title: "Secure handling", text: "Careful packaging checks and proof of delivery on arrival." },
];

export type Testimonial = { quote: string; name: string; role: string };

// Illustrative placeholders — replace with real, attributable customer quotes.
export const testimonials: Testimonial[] = [
  {
    quote:
      "Booking took two minutes and the live tracking meant I never had to chase an update. The parcel arrived a day early.",
    name: "A. Okafor",
    role: "Small business owner",
  },
  {
    quote:
      "I ship orders every week and the business rates plus pickups have saved me hours. Support actually answers.",
    name: "M. Bello",
    role: "Online retailer",
  },
  {
    quote:
      "Sent documents interstate and they arrived next morning, exactly as quoted. Clear pricing, no surprises.",
    name: "J. Daniels",
    role: "Frequent sender",
  },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "How do I track my parcel?",
    a: "Every shipment gets a tracking number in your confirmation email. Enter it on the Track page to see live status updates from pickup to delivery.",
  },
  {
    q: "Can you pick up from my address?",
    a: "Yes. Choose doorstep pickup when you book and we'll collect from your home or office. You can also drop off at any SwiftExpress location.",
  },
  {
    q: "How long does delivery take?",
    a: "Express options move time-critical parcels fastest, while standard parcel delivery balances speed and cost. You'll see an estimated timeframe before you book.",
  },
  {
    q: "Is my parcel insured?",
    a: "Eligible parcels include cover, and you can add protection for higher-value items during booking. Secure handling and proof of delivery come as standard.",
  },
  {
    q: "Do you deliver internationally?",
    a: "Yes. We ship across borders with customs guidance built into the booking flow, so your international parcels keep moving.",
  },
  {
    q: "Do you offer business and bulk rates?",
    a: "We do. Businesses get volume pricing, scheduled pickups, fulfilment and integration options. Get in touch through the Help centre to set up an account.",
  },
];
