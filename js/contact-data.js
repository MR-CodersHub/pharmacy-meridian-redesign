// Centralized Contact Configuration for Pharmacy Meridian
// Replace demonstration values below with verified business details when available.

window.pharmacyContactData = {
  businessName: "Pharmacy Meridian",
  formEndpoint: "", // Configure backend or email-service URL here when ready
  address: {
    officeName: "Pharmacy Meridian – Customer Support Office",
    city: "Tiruppur",
    state: "Tamil Nadu",
    country: "India",
    fullAddress: "Pharmacy Meridian – Customer Support Office, Tiruppur, Tamil Nadu, India.",
    note: "Sample city-level address for development (not a verified street address).",
    isDemo: true
  },
  phone: {
    display: "+91 00000 00000",
    note: "Demonstration contact number (not an operational phone line).",
    isDemo: true
  },
  email: {
    display: "hello@pharmacymeridian.example",
    note: "Demonstration email using reserved .example domain.",
    isDemo: true
  },
  socialLinks: [
    { name: "Instagram", icon: "bi-instagram", handle: "@pharmacymeridian_demo", url: "", isDemo: true },
    { name: "Facebook", icon: "bi-facebook", handle: "Pharmacy Meridian Demo", url: "", isDemo: true },
    { name: "LinkedIn", icon: "bi-linkedin", handle: "Pharmacy Meridian Demo", url: "", isDemo: true }
  ],
  officeHours: [
    { day: "Monday", hours: "9:00 AM – 6:00 PM", type: "weekday" },
    { day: "Tuesday", hours: "9:00 AM – 6:00 PM", type: "weekday" },
    { day: "Wednesday", hours: "9:00 AM – 6:00 PM", type: "weekday" },
    { day: "Thursday", hours: "9:00 AM – 6:00 PM", type: "weekday" },
    { day: "Friday", hours: "9:00 AM – 6:00 PM", type: "weekday" },
    { day: "Saturday", hours: "9:00 AM – 2:00 PM", type: "weekend" },
    { day: "Sunday", hours: "Closed", type: "closed" }
  ],
  map: {
    city: "Tiruppur, Tamil Nadu, India",
    embedUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=77.2600%2C11.0500%2C77.4200%2C11.1700&layer=mapnik",
    largerMapUrl: "https://www.openstreetmap.org/?mlat=11.1085&mlon=77.3411#map=12/11.1085/77.3411",
    isDemoLocation: true
  }
};
