// Centralized Category Data Source for Pharmacy Meridian
// Single source of truth: derives products dynamically from window.pharmacyProducts via categoryId

window.pharmacyCategories = [
  {
    id: "pain-fever",
    name: "Pain & Fever Relief",
    shortDesc: "Tablets & temperature monitoring",
    intro: "Explore everyday healthcare essentials related to pain and fever relief. (Expandable verified catalogue)",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
    subcategories: ["Oral Tablets", "Temperature Monitoring"],
    catalogUrl: "#collection-pain-fever"
  },
  {
    id: "heart-bp",
    name: "Heart & Blood Pressure",
    shortDesc: "Upper arm monitors & SpO2 devices",
    intro: "Discover products and healthcare essentials that support everyday heart and blood pressure monitoring needs. (Expandable verified catalogue)",
    image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=800&q=80",
    subcategories: ["Blood Pressure Monitors", "Pulse Oximeters"],
    catalogUrl: "#collection-heart-bp"
  },
  {
    id: "vitamins-wellness",
    name: "Vitamins & Wellness",
    shortDesc: "Multivitamins & oral hydration",
    intro: "Explore available wellness essentials and products designed for everyday health routines. (Expandable verified catalogue)",
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=800&q=80",
    subcategories: ["Multivitamins", "Oral Hydration"],
    catalogUrl: "#collection-vitamins-wellness"
  },
  {
    id: "baby-maternal",
    name: "Baby & Maternal Care",
    shortDesc: "Gentle baby lotion & daily care",
    intro: "Find carefully selected baby care and maternal healthcare essentials. (Expandable verified catalogue)",
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=800&q=80",
    subcategories: ["Baby Skin Care"],
    catalogUrl: "#collection-baby-maternal"
  },
  {
    id: "skin-personal",
    name: "Skin & Personal Care",
    shortDesc: "Antiseptic, hygiene & first aid",
    intro: "Explore personal care and hygiene essentials for everyday routines. (Expandable verified catalogue)",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    subcategories: ["Antiseptic", "Hand Hygiene", "First Aid"],
    catalogUrl: "#collection-skin-personal"
  },
  {
    id: "diabetes-care",
    name: "Diabetes Care",
    shortDesc: "Blood glucose test strips & care",
    intro: "Discover available diabetes-related monitoring products and everyday healthcare essentials. (Expandable verified catalogue)",
    image: "assets/images/products/glucose-monitor.jpg",
    subcategories: ["Blood Glucose Test Strips"],
    catalogUrl: "#collection-diabetes-care"
  }
];
