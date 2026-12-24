// Centralized Health Hub Topics & Educational Articles
// Single source of truth for health-hub.html and blog-details.html?article=<slug>

window.healthHubTopics = [
  {
    id: "medicine-awareness",
    name: "Medicine Awareness",
    shortIntro: "Reading labels, storage habits, and responsible prescription use.",
    icon: "bi-capsule",
    image: "assets/images/about-story-care.jpg"
  },
  {
    id: "everyday-wellness",
    name: "Everyday Wellness",
    shortIntro: "Practical daily routines that support steady, balanced living.",
    icon: "bi-sun",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "health-monitoring",
    name: "Health Monitoring",
    shortIntro: "Understanding home blood pressure and blood glucose devices.",
    icon: "bi-activity",
    image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "family-baby-care",
    name: "Family & Baby Care",
    shortIntro: "Gentle everyday skin and comfort care for infants and families.",
    icon: "bi-stars",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "skin-personal-hygiene",
    name: "Skin & Personal Hygiene",
    shortIntro: "Clean handwashing and everyday personal hygiene awareness.",
    icon: "bi-droplet",
    image: "assets/images/products/hand-sanitizer.jpg"
  },
  {
    id: "nutrition-hydration",
    name: "Nutrition & Hydration",
    shortIntro: "Fluid balance, electrolytes, and reading nutrition information.",
    icon: "bi-cup-straw",
    image: "assets/images/products/ors-electrolyte-sachets.jpg"
  }
];

window.healthHubArticles = [
  {
    id: "understanding-medicine-labels",
    slug: "understanding-medicine-labels",
    title: "Understanding Medicine Labels: What Should You Look For?",
    category: "Medicine Awareness",
    categoryId: "medicine-awareness",
    excerpt:
      "Learn how to read active ingredients, expiry dates, storage instructions, and prescription indicators on medicine packaging.",
    featuredImage: "assets/images/about-story-care.jpg",
    imageAlt: "Pharmacist holding medicine packaging and reviewing printed label information",
    publishedDate: "2026-11-12",
    updatedDate: "2026-12-20",
    readingTime: 5,
    author: "Pharmacy Meridian Editorial Team",
    tags: ["medicine-labels", "otc", "rx-required", "medicine-awareness"],
    featured: true,
    editorsPick: true,
    introduction:
      "Every medicine package carries essential details designed to help people use products safely. Taking a minute to read the front and back of a medicine label helps prevent accidental duplication of active ingredients, improper storage, or missed prescription requirements.",
    keyTakeaways: [
      "Check the active ingredient name, not just the brand name, to avoid taking two products with the same ingredient.",
      "Verify the expiry date and batch number before using any stored medicine.",
      "Look for OTC versus prescription-required indicators and follow storage directions printed on the pack."
    ],
    readerNote:
      "Always follow the instructions printed on your medicine packaging or provided by your prescribing doctor and licensed pharmacist. Do not alter prescribed doses without professional guidance.",
    sections: [
      {
        id: "active-ingredients",
        heading: "1. Active Ingredients and Strength",
        paragraphs: [
          "The active ingredient is the chemical component responsible for the medicine's intended effect. Many different brand names can contain the exact same active ingredient—for example, paracetamol.",
          "Checking the strength (such as mg per tablet or ml) alongside the active ingredient helps you compare products accurately and avoid accidentally doubling up on similar medicines."
        ],
        bullets: [
          "Look for the generic or active ingredient name listed beneath or beside the brand name.",
          "Note the unit strength per tablet, capsule, or measured spoonful."
        ]
      },
      {
        id: "expiry-batch",
        heading: "2. Expiry Date and Batch Details",
        paragraphs: [
          "Every legitimate medicine pack prints a manufacturing date, batch number, and expiry date. Medicines stored past their expiry date may lose potency or degrade.",
          "If a label is smudged, torn, or unreadable, ask a licensed pharmacist before using the product."
        ],
        bullets: []
      },
      {
        id: "storage-warnings",
        heading: "3. Storage Conditions and Usage Warnings",
        paragraphs: [
          "Labels specify where a product should be kept—commonly in a cool, dry place away from direct sunlight and moisture. Some products require refrigeration, while others should never be frozen.",
          "Warning sections highlight who should avoid the product or when to consult a healthcare professional before use."
        ],
        bullets: [
          "Keep all medicines out of reach and sight of children.",
          "Store items in their original packaging so instructions remain attached."
        ]
      }
    ],
    references: [
      {
        title: "Over-the-Counter Medicines",
        org: "MedlinePlus (U.S. National Library of Medicine)",
        url: "https://medlineplus.gov/overthecountermedicines.html"
      },
      {
        title: "Medicines Information and Safe Use",
        org: "NHS (National Health Service)",
        url: "https://www.nhs.uk/medicines/"
      }
    ],
    relatedIds: ["medicine-storage-expiry", "prescription-medicines", "healthy-daily-habits"]
  },
  {
    id: "medicine-storage-expiry",
    slug: "medicine-storage-expiry",
    title: "Why Medicine Storage and Expiry Dates Matter",
    category: "Medicine Awareness",
    categoryId: "medicine-awareness",
    excerpt:
      "How heat, humidity, and light affect household medicines—and simple habits for organizing your home medicine cabinet.",
    featuredImage: "https://images.unsplash.com/photo-1550572017-edd951b55104?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Blister pack tablets on a clean neutral surface",
    publishedDate: "2026-11-18",
    updatedDate: "2026-12-18",
    readingTime: 4,
    author: "Pharmacy Meridian Editorial Team",
    tags: ["storage", "expiry-dates", "medicine-awareness"],
    featured: false,
    editorsPick: true,
    introduction:
      "Where you keep medicines at home matters just as much as how you take them. Bathroom cabinets and sunny kitchen windowsills expose tablets, syrups, and strips to heat and moisture that can degrade products before their printed expiry date.",
    keyTakeaways: [
      "Avoid storing medicines in humid bathrooms or near kitchen stoves.",
      "Keep tablets in their original blister strips or bottles until ready for use.",
      "Inspect your home medicine box periodically and separate expired items."
    ],
    readerNote:
      "Never use medicines past their expiry date, and consult local pharmacy or municipal guidelines for safe disposal of unused or expired medicines.",
    sections: [
      {
        id: "heat-humidity",
        heading: "1. Why Bathrooms Are Often Too Humid",
        paragraphs: [
          "Despite the phrase 'medicine cabinet,' steam from showers raises humidity and temperature repeatedly throughout the day. Moisture can soften capsules, discolor tablets, and reduce shelf stability.",
          "A dry bedroom drawer or dedicated high shelf away from sunlight is usually more suitable for room-temperature medicines."
        ],
        bullets: []
      },
      {
        id: "original-packaging",
        heading: "2. Keeping Original Packaging Intact",
        paragraphs: [
          "Original cartons and blister packs protect against light and air while preserving the printed expiry date, dosage instructions, and warnings.",
          "Mixing loose pills into an unlabeled container increases the risk of mix-ups and makes expiry checks impossible."
        ],
        bullets: [
          "Check expiry dates every few months.",
          "Never flush or pour unused medicines down sinks unless specifically instructed."
        ]
      }
    ],
    references: [
      {
        title: "Where and How to Dispose of Unused Medicines",
        org: "U.S. Food and Drug Administration (FDA)",
        url: "https://www.fda.gov/consumers/consumer-updates/where-and-how-dispose-unused-medicines"
      },
      {
        title: "Storing Medicines Safely",
        org: "MedlinePlus (U.S. National Library of Medicine)",
        url: "https://medlineplus.gov/ency/patientinstructions/000534.htm"
      }
    ],
    relatedIds: ["understanding-medicine-labels", "prescription-medicines", "healthy-daily-habits"]
  },
  {
    id: "prescription-medicines",
    slug: "prescription-medicines",
    title: "Understanding Prescription Medicines and Responsible Use",
    category: "Medicine Awareness",
    categoryId: "medicine-awareness",
    excerpt:
      "Why certain medicines require a doctor's prescription and the role of pharmacist verification before supply.",
    featuredImage: "assets/images/pharmacist-review.jpg",
    imageAlt: "Licensed pharmacist reviewing a paper prescription at a pharmacy counter",
    publishedDate: "2026-11-24",
    updatedDate: "2026-12-19",
    readingTime: 5,
    author: "Pharmacy Meridian Editorial Team",
    tags: ["prescription", "pharmacist-review", "medicine-awareness"],
    featured: false,
    editorsPick: false,
    introduction:
      "Medicines are generally grouped into over-the-counter (OTC) items and prescription-required medicines. Prescription classification exists because certain medicines—such as antibiotics or specific chronic-care treatments—need clinical assessment before use.",
    keyTakeaways: [
      "Prescription-required medicines are evaluated by a doctor for your specific condition.",
      "Pharmacists verify prescription clarity, dosage, and potential interactions before dispensing.",
      "Never share prescription medicines with another person, even if symptoms appear similar."
    ],
    readerNote:
      "Do not start, stop, or change prescription medicines without consulting your prescribing healthcare professional.",
    sections: [
      {
        id: "why-rx-exists",
        heading: "1. Why Some Medicines Require a Prescription",
        paragraphs: [
          "Prescription medicines often require accurate diagnosis, tailored strength selection, or monitoring for side effects and interactions with other medications.",
          "Using antibiotics without medical need, for instance, contributes to antimicrobial resistance and may not address the underlying illness."
        ],
        bullets: []
      },
      {
        id: "role-of-pharmacist",
        heading: "2. The Role of Pharmacist Verification",
        paragraphs: [
          "Before a prescription medicine is packed, a licensed pharmacist reviews the prescription details, confirms the strength and instructions, and checks for potential interactions.",
          "This verification step adds an important layer of safety to both in-person and online pharmacy orders."
        ],
        bullets: [
          "Keep a list of all medicines and supplements you regularly take.",
          "Share your complete prescription clearly when submitting an order."
        ]
      }
    ],
    references: [
      {
        title: "Antimicrobial Resistance Fact Sheet",
        org: "World Health Organization (WHO)",
        url: "https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance"
      },
      {
        title: "Safe Use of Medicines",
        org: "MedlinePlus (U.S. National Library of Medicine)",
        url: "https://medlineplus.gov/medicines.html"
      }
    ],
    relatedIds: ["understanding-medicine-labels", "medicine-storage-expiry", "home-blood-pressure-monitoring"]
  },
  {
    id: "healthy-daily-habits",
    slug: "healthy-daily-habits",
    title: "Building Healthy Daily Habits That Last",
    category: "Everyday Wellness",
    categoryId: "everyday-wellness",
    excerpt:
      "How small, consistent routines around sleep, movement, and hydration support everyday wellbeing.",
    featuredImage: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Calm everyday wellness setting",
    publishedDate: "2026-12-01",
    updatedDate: "2026-12-16",
    readingTime: 4,
    author: "Pharmacy Meridian Editorial Team",
    tags: ["daily-habits", "sleep", "everyday-wellness"],
    featured: false,
    editorsPick: true,
    introduction:
      "Lasting wellness rarely comes from dramatic overnight changes. Instead, steady, repeatable habits—getting regular sleep, moving throughout the day, and keeping basic home care organized—build a reliable foundation.",
    keyTakeaways: [
      "Consistent sleep and wake times help regulate daily energy.",
      "Short walks and light stretching add up across the week.",
      "Keeping an organized home care kit reduces stress during minor seasonal discomforts."
    ],
    readerNote:
      "General wellness habits complement—but do not replace—routine medical checkups or professional care for ongoing health conditions.",
    sections: [
      {
        id: "sleep-consistency",
        heading: "1. Prioritizing Sleep Consistency",
        paragraphs: [
          "Public health guidance emphasizes regular sleep schedules as a core pillar of physical and mental wellbeing. Most adults benefit from seven or more hours of quality sleep per night.",
          "Limiting bright screens right before bed and keeping a cool, dark sleeping space can make rest more consistent."
        ],
        bullets: []
      },
      {
        id: "daily-movement",
        heading: "2. Sustainable Daily Movement",
        paragraphs: [
          "Regular moderate physical activity supports cardiovascular health, mobility, and mood. Choosing activities you enjoy—like brisk walking or cycling—makes consistency far easier."
        ],
        bullets: [
          "Break up long periods of sitting with short movement breaks.",
          "Pair new habits with existing daily routines, such as a walk after meals."
        ]
      }
    ],
    references: [
      {
        title: "Physical Activity Guidelines and Recommendations",
        org: "World Health Organization (WHO)",
        url: "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
      },
      {
        title: "About Sleep and Your Health",
        org: "Centers for Disease Control and Prevention (CDC)",
        url: "https://www.cdc.gov/sleep/about/index.html"
      }
    ],
    relatedIds: ["hydration-everyday-wellness", "home-blood-pressure-monitoring", "everyday-hand-hygiene"]
  },
  {
    id: "home-blood-pressure-monitoring",
    slug: "home-blood-pressure-monitoring",
    title: "Understanding Home Blood Pressure Monitoring",
    category: "Health Monitoring",
    categoryId: "health-monitoring",
    excerpt:
      "Practical steps for taking consistent upper-arm blood pressure readings at home and keeping a log for your doctor.",
    featuredImage: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Home health monitoring equipment",
    publishedDate: "2026-12-05",
    updatedDate: "2026-12-21",
    readingTime: 5,
    author: "Pharmacy Meridian Editorial Team",
    tags: ["blood-pressure", "monitoring", "health-monitoring"],
    featured: false,
    editorsPick: false,
    introduction:
      "Home blood pressure monitors help individuals track trends between clinic visits. However, posture, cuff placement, and timing can all influence a single reading, making proper technique essential.",
    keyTakeaways: [
      "Rest quietly for 5 minutes before taking a measurement.",
      "Keep your back supported, feet flat on the floor, and arm resting at heart level.",
      "Record readings over time rather than relying on a single measurement."
    ],
    readerNote:
      "Home blood pressure monitors support ongoing tracking but do not independently establish a medical diagnosis. Always share your log with a qualified clinician before making any medication changes.",
    sections: [
      {
        id: "preparing-measurement",
        heading: "1. Preparing for a Reading",
        paragraphs: [
          "Avoid caffeine, exercise, and smoking for at least 30 minutes prior to measuring. Empty your bladder first, as a full bladder can temporarily raise readings.",
          "Sit calmly in a chair with your back supported and legs uncrossed for five minutes."
        ],
        bullets: []
      },
      {
        id: "cuff-placement",
        heading: "2. Proper Cuff Fit and Arm Position",
        paragraphs: [
          "Place the cuff directly on bare skin—not over thick clothing—above the bend of the elbow, and rest your arm on a flat table so the cuff sits at heart level.",
          "Using an appropriately sized cuff is important for accuracy."
        ],
        bullets: [
          "Take two readings a minute apart and record both.",
          "Follow your specific device manufacturer's manual for calibration and care."
        ]
      }
    ],
    references: [
      {
        title: "Measure Your Blood Pressure",
        org: "Centers for Disease Control and Prevention (CDC)",
        url: "https://www.cdc.gov/high-blood-pressure/measure/index.html"
      },
      {
        title: "Hypertension Fact Sheet",
        org: "World Health Organization (WHO)",
        url: "https://www.who.int/news-room/fact-sheets/detail/hypertension"
      }
    ],
    relatedIds: ["blood-glucose-monitoring", "prescription-medicines", "healthy-daily-habits"]
  },
  {
    id: "blood-glucose-monitoring",
    slug: "blood-glucose-monitoring",
    title: "A Beginner's Guide to Blood Glucose Monitoring Devices",
    category: "Health Monitoring",
    categoryId: "health-monitoring",
    excerpt:
      "How blood glucose meters and meter-specific test strips work together, and general care tips for accurate home checks.",
    featuredImage: "assets/images/products/glucose-monitor.jpg",
    imageAlt: "Blood glucose test strips and monitoring packaging",
    publishedDate: "2026-12-08",
    updatedDate: "2026-12-21",
    readingTime: 5,
    author: "Pharmacy Meridian Editorial Team",
    tags: ["blood-glucose", "test-strips", "health-monitoring"],
    featured: false,
    editorsPick: false,
    introduction:
      "For people advised by their healthcare provider to check blood sugar at home, understanding how meters, test strips, and lancets work together helps make daily monitoring smoother and more reliable.",
    keyTakeaways: [
      "Always match test strips to the exact meter brand and model—strips are not universal.",
      "Wash and dry hands thoroughly before lancing to avoid residue affecting readings.",
      "Store test strips in their tightly closed original vial away from heat and moisture."
    ],
    readerNote:
      "Blood glucose meters support monitoring and do not replace laboratory testing or clinical evaluation. Consult your doctor for target ranges and testing schedules.",
    sections: [
      {
        id: "strip-compatibility",
        heading: "1. Why Meter and Strip Compatibility Matters",
        paragraphs: [
          "Each blood glucose meter is calibrated for a specific test strip chemistry. Using strips intended for a different brand or even a different model from the same manufacturer can produce errors or fail to read.",
          "Always verify the model name on both your meter and the strip box before purchasing."
        ],
        bullets: []
      },
      {
        id: "clean-technique",
        heading: "2. Clean Handling and Strip Storage",
        paragraphs: [
          "Food residue or lotion on fingertips can skew a drop of blood. Washing with warm water and soap and drying completely before testing is a simple, effective step.",
          "Close the test strip container immediately after removing a strip, and check the container's expiry date."
        ],
        bullets: [
          "Use a fresh sterile lancet for each fingerstick.",
          "Dispose of used lancets safely in a rigid sharps container."
        ]
      }
    ],
    references: [
      {
        title: "Blood Glucose Monitoring Devices",
        org: "U.S. Food and Drug Administration (FDA)",
        url: "https://www.fda.gov/medical-devices/in-vitro-diagnostics/blood-glucose-monitoring-devices"
      },
      {
        title: "Managing Blood Sugar",
        org: "Centers for Disease Control and Prevention (CDC)",
        url: "https://www.cdc.gov/diabetes/treatment/index.html"
      }
    ],
    relatedIds: ["home-blood-pressure-monitoring", "understanding-medicine-labels", "hydration-everyday-wellness"]
  },
  {
    id: "baby-skin-care",
    slug: "baby-skin-care",
    title: "Gentle Everyday Skin Care for Babies",
    category: "Family & Baby Care",
    categoryId: "family-baby-care",
    excerpt:
      "Understanding why infant skin is more delicate and simple, gentle bathing and moisturizing practices.",
    featuredImage: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Gentle baby lotion bottle for daily infant skin care",
    publishedDate: "2026-12-11",
    updatedDate: "2026-12-20",
    readingTime: 4,
    author: "Pharmacy Meridian Editorial Team",
    tags: ["baby-care", "skin-care", "family-baby-care"],
    featured: false,
    editorsPick: false,
    introduction:
      "A baby's skin barrier is still developing during the first months of life, making it more sensitive to dryness, friction, and harsh fragrances. Gentle daily care helps keep skin comfortable.",
    keyTakeaways: [
      "Use lukewarm—not hot—water and keep baths short.",
      "Choose mild, fragrance-free or baby-formulated cleansers and lotions.",
      "Pat skin dry gently with a soft towel rather than rubbing."
    ],
    readerNote:
      "If a baby develops a persistent rash, redness, blistering, or signs of discomfort or fever, seek guidance from a pediatrician or qualified healthcare professional.",
    sections: [
      {
        id: "bathing-basics",
        heading: "1. Gentle Bathing Basics",
        paragraphs: [
          "Newborns and young infants do not need long daily baths with heavy soaps. Short, lukewarm baths a few times a week—while keeping the diaper area, neck folds, and hands clean daily—help preserve natural skin moisture."
        ],
        bullets: []
      },
      {
        id: "moisturizing-care",
        heading: "2. Locking in Moisture",
        paragraphs: [
          "Applying a mild baby lotion or cream shortly after patting the skin dry helps reduce dryness, especially in dry weather or air-conditioned rooms.",
          "Always test any new product on a small area first and follow age-appropriate label instructions."
        ],
        bullets: []
      }
    ],
    references: [
      {
        title: "Washing and Bathing Your Baby",
        org: "NHS (National Health Service)",
        url: "https://www.nhs.uk/conditions/baby/caring-for-a-newborn/washing-and-bathing-your-baby/"
      },
      {
        title: "Infant and Newborn Care",
        org: "MedlinePlus (U.S. National Library of Medicine)",
        url: "https://medlineplus.gov/infantandnewborncare.html"
      }
    ],
    relatedIds: ["everyday-hand-hygiene", "healthy-daily-habits", "understanding-medicine-labels"]
  },
  {
    id: "everyday-hand-hygiene",
    slug: "everyday-hand-hygiene",
    title: "Everyday Hand Hygiene and Personal Care Practices",
    category: "Skin & Personal Hygiene",
    categoryId: "skin-personal-hygiene",
    excerpt:
      "When to wash with soap and water versus using alcohol-based hand sanitizer, and how to care for your skin.",
    featuredImage: "assets/images/products/hand-sanitizer.jpg",
    imageAlt: "Alcohol-based hand sanitizer bottle",
    publishedDate: "2026-12-14",
    updatedDate: "2026-12-22",
    readingTime: 4,
    author: "Pharmacy Meridian Editorial Team",
    tags: ["hand-hygiene", "sanitizer", "skin-personal-hygiene"],
    featured: false,
    editorsPick: false,
    introduction:
      "Clean hands are one of the simplest everyday ways to reduce the spread of common germs at home, work, and while travelling. Knowing when to use soap and water versus hand sanitizer keeps hygiene effective.",
    keyTakeaways: [
      "Wash with soap and clean running water for at least 20 seconds when hands are visibly dirty or after using the washroom.",
      "Use an alcohol-based hand sanitizer (at least 60% alcohol) when soap and water are not available.",
      "Apply a gentle moisturizer if frequent washing causes dry skin."
    ],
    readerNote:
      "Keep alcohol-based hand sanitizers out of reach of young children and supervise use.",
    sections: [
      {
        id: "soap-vs-sanitizer",
        heading: "1. Soap and Water vs. Hand Sanitizer",
        paragraphs: [
          "Soap and running water physically lift away dirt, grease, and a wide range of microbes. When hands are visibly soiled, after handling food, or after using the toilet, soap and water is the preferred method.",
          "When travelling or away from a sink, an alcohol-based hand rub containing at least 60% alcohol offers a practical alternative—rubbing across all surfaces until hands feel dry."
        ],
        bullets: []
      },
      {
        id: "skin-comfort",
        heading: "2. Protecting Skin From Dryness",
        paragraphs: [
          "Frequent handwashing can strip surface lipids. Using lukewarm water and applying a plain, gentle hand cream afterward helps maintain skin comfort."
        ],
        bullets: []
      }
    ],
    references: [
      {
        title: "About Handwashing",
        org: "Centers for Disease Control and Prevention (CDC)",
        url: "https://www.cdc.gov/clean-hands/about/index.html"
      },
      {
        title: "Hand Hygiene Guidance",
        org: "World Health Organization (WHO)",
        url: "https://www.who.int/teams/integrated-health-services/infection-prevention-control/hand-hygiene"
      }
    ],
    relatedIds: ["baby-skin-care", "healthy-daily-habits", "hydration-everyday-wellness"]
  },
  {
    id: "hydration-everyday-wellness",
    slug: "hydration-everyday-wellness",
    title: "Understanding Hydration and Everyday Wellness",
    category: "Nutrition & Hydration",
    categoryId: "nutrition-hydration",
    excerpt:
      "Why steady fluid intake matters in warm weather and how oral rehydration salts (ORS) work when fluids are lost.",
    featuredImage: "assets/images/products/ors-electrolyte-sachets.jpg",
    imageAlt: "Oral rehydration salts sachet packet",
    publishedDate: "2026-12-17",
    updatedDate: "2026-12-22",
    readingTime: 4,
    author: "Pharmacy Meridian Editorial Team",
    tags: ["hydration", "ors", "nutrition-hydration"],
    featured: false,
    editorsPick: false,
    introduction:
      "Water supports temperature regulation, circulation, and everyday energy. During hot weather, physical exertion, or mild fluid loss, understanding basic hydration—and when oral rehydration salts (ORS) are used—is practical household knowledge.",
    keyTakeaways: [
      "Sip fluids steadily throughout the day rather than waiting until you feel very thirsty.",
      "Standard WHO-formula ORS sachets are mixed with the exact amount of clean drinking water specified on the packet.",
      "Seek prompt medical care for signs of severe dehydration, especially in young children or older adults."
    ],
    readerNote:
      "General hydration tips do not replace individualized fluid guidance for people with kidney, heart, or fluid-restricted medical conditions.",
    sections: [
      {
        id: "daily-fluids",
        heading: "1. Everyday Fluid Balance",
        paragraphs: [
          "Fluid needs vary with climate, activity level, and age. Plain water, milk, and water-rich fruits and vegetables all contribute to daily hydration."
        ],
        bullets: []
      },
      {
        id: "using-ors-correctly",
        heading: "2. Preparing Oral Rehydration Salts (ORS) Properly",
        paragraphs: [
          "ORS packets contain a balanced ratio of salts and glucose designed to help the body absorb water during mild dehydration from diarrhoea or heat.",
          "Always dissolve the entire sachet in the exact volume of clean, safe drinking water stated on the packet—never add extra sugar or boil the solution after mixing."
        ],
        bullets: [
          "Use prepared ORS within 24 hours and keep it covered.",
          "Consult a doctor if symptoms persist or worsen."
        ]
      }
    ],
    references: [
      {
        title: "Diarrhoeal Disease & Oral Rehydration Salts",
        org: "World Health Organization (WHO)",
        url: "https://www.who.int/news-room/fact-sheets/detail/diarrhoeal-disease"
      },
      {
        title: "Water, Drinks and Hydration",
        org: "NHS (National Health Service)",
        url: "https://www.nhs.uk/live-well/eat-well/food-guidelines-and-food-labels/water-drinks-nutrition/"
      }
    ],
    relatedIds: ["healthy-daily-habits", "understanding-medicine-labels", "everyday-hand-hygiene"]
  }
];
