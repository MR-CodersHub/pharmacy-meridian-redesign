// Centralized Healthcare Services Data for Pharmacy Meridian
// Single source of truth for services.html and service-details.html?service=<id>

window.pharmacyServices = [
  {
    id: "prescription-upload",
    number: "01",
    title: "Prescription Upload",
    shortDescription:
      "Submit your doctor's prescription through a convenient online process and provide the required details for review.",
    eyebrow: "Service 01 · Online Submission",
    heroTitle: "Your Prescription, Ready for Review.",
    heroDescription:
      "Upload a clear photo or PDF of your doctor's prescription along with your contact and delivery details to begin the pharmacist verification workflow.",
    image: "assets/images/about-story-care.jpg",
    imageAlt: "Paper prescription beside a smartphone ready for online upload",
    icon: "bi-file-earmark-medical",
    explanation: {
      whatItIs:
        "Prescription Upload is Pharmacy Meridian's online intake step for medicines that carry an RX REQUIRED classification. It lets you submit your doctor's prescription digitally instead of visiting a physical counter first.",
      whyNeeded:
        "Prescription-only medicines cannot be supplied without a valid doctor's prescription. Submitting it upfront allows our team to review requirements before preparing your order.",
      howProvided:
        "Through the upload interface, you enter your full name, phone number, delivery address, and attach a JPG, PNG, or PDF file (up to 10MB), with optional notes for the reviewing pharmacist.",
      whatToExpect:
        "Once submitted, your prescription enters the pharmacist review queue. The team contacts you to confirm medication details and next steps.",
      scopeNote:
        "This service covers prescription intake and forwarding for pharmacist review; it does not generate new prescriptions, diagnose conditions, or guarantee authorization."
    },
    steps: [
      {
        num: "01",
        title: "Prepare your prescription",
        desc: "Ensure your doctor's prescription is legible, complete, and saved as an image (JPG, PNG) or PDF file."
      },
      {
        num: "02",
        title: "Enter the requested details",
        desc: "Provide your full name, phone number, and delivery address details in the submission form."
      },
      {
        num: "03",
        title: "Upload the prescription file",
        desc: "Drag and drop or select your prescription file (up to 10MB) and add any optional pharmacist notes."
      },
      {
        num: "04",
        title: "Submit for review",
        desc: "Send your form so the prescription is logged for verification."
      },
      {
        num: "05",
        title: "Continue with the pharmacist verification process",
        desc: "A licensed pharmacist reviews the submitted details before authorizing applicable medicines."
      }
    ],
    requirements: [
      "Clear photo or scan (JPG, PNG, or PDF, max 10MB)",
      "Full Name and valid Contact Number",
      "Complete delivery street address, city, and pincode",
      "Optional medicine names or refill notes if helpful"
    ],
    features: [
      "Supports JPG, PNG, and PDF uploads",
      "Drag-and-drop file attachment",
      "Optional pharmacist notes field",
      "Direct handoff to licensed pharmacist review"
    ],
    faqs: [
      {
        q: "Which file formats are accepted when uploading a prescription?",
        a: "The upload interface accepts JPG, PNG, and PDF files up to 10MB."
      },
      {
        q: "Can I include notes about specific medicines or quantities?",
        a: "Yes. The form includes an optional Medications or Pharmacist Notes field where you can add details for the reviewing pharmacist."
      },
      {
        q: "Does submitting a prescription automatically place a final order?",
        a: "No. Submitting the form sends your prescription for licensed pharmacist review and confirmation before packing."
      }
    ],
    ctaLabel: "Upload Prescription",
    ctaAction: "open-rx-modal",
    ctaUrl: "#prescription-upload",
    secondaryLabel: "View All Services",
    secondaryUrl: "services.html"
  },
  {
    id: "pharmacist-review",
    number: "02",
    title: "Pharmacist Review & Verification",
    shortDescription:
      "Understand how a licensed pharmacist reviews prescriptions and checks the necessary information before authorizing applicable medicines.",
    eyebrow: "Service 02 · Clinical Verification",
    heroTitle: "Every Prescription Deserves Careful Attention.",
    heroDescription:
      "Learn how licensed pharmacists review submitted prescriptions, check dosage and potential interactions, and authorize eligible medicines prior to packing.",
    image: "assets/images/pharmacist-review.jpg",
    imageAlt: "Licensed pharmacist reviewing a prescription at a pharmacy counter",
    icon: "bi-clipboard2-check",
    explanation: {
      whatItIs:
        "Pharmacist Review & Verification is the human clinical check performed on submitted prescriptions before prescription-required medicines are packed.",
      whyNeeded:
        "Verifying prescription details, dosage instructions, and potential drug interactions helps catch issues early and supports responsible medicine supply.",
      howProvided:
        "A licensed pharmacist inspects the uploaded prescription, reviews dosage clarity and interactions, and authorizes the supply where appropriate.",
      whatToExpect:
        "After submission, the pharmacy team reviews the prescription and contacts you to confirm pricing and dispatch timing. If clarification is needed, confirmation is handled through customer contact.",
      scopeNote:
        "Pharmacists do not diagnose medical conditions, write new prescriptions, or guarantee automatic approval of every submission."
    },
    steps: [
      {
        num: "01",
        title: "Prescription intake check",
        desc: "The uploaded prescription document and customer contact details are received for review."
      },
      {
        num: "02",
        title: "Dosage & detail verification",
        desc: "A licensed pharmacist checks the prescribed medicine names, strengths, and dosage instructions."
      },
      {
        num: "03",
        title: "Interaction screening",
        desc: "Relevant interaction checks are performed against noted medications before supply is approved."
      },
      {
        num: "04",
        title: "Authorization & confirmation",
        desc: "Where appropriate, the pharmacist authorizes the prescription and the team confirms next steps with you."
      }
    ],
    requirements: [
      "A legible, valid doctor's prescription",
      "Accurate contact number for confirmation",
      "Clear notes if you are taking other regular medications"
    ],
    features: [
      "100% human-reviewed prescription checks",
      "Dosage and interaction screening",
      "Authorization prior to medicine packing",
      "Confirmation contact before dispatch"
    ],
    faqs: [
      {
        q: "Who reviews my submitted prescription?",
        a: "Every prescription submission is reviewed by a licensed pharmacist before applicable medicines are authorized."
      },
      {
        q: "Is approval automatic once I upload a file?",
        a: "No. Verification is a manual review by a licensed pharmacist and is not an automated approval system."
      },
      {
        q: "Can the pharmacist prescribe a new medicine for me?",
        a: "No. Pharmacists verify and authorize medicines based on a doctor's prescription; they do not diagnose or issue new prescriptions."
      }
    ],
    ctaLabel: "Start with Prescription Upload",
    ctaAction: "open-rx-modal",
    ctaUrl: "service-details.html?service=prescription-upload",
    secondaryLabel: "Explore Medicine Delivery",
    secondaryUrl: "service-details.html?service=medicine-delivery"
  },
  {
    id: "medicine-delivery",
    number: "03",
    title: "Medicine Packing & Delivery",
    shortDescription:
      "Learn how approved orders are prepared, safely packed and arranged for delivery to your doorstep.",
    eyebrow: "Service 03 · Safe Fulfilment",
    heroTitle: "From Preparation to Your Doorstep.",
    heroDescription:
      "Understand how verified prescription orders and eligible essentials are packed in temperature-controlled packaging and dispatched to your doorstep.",
    image: "assets/images/about-pharmacist.jpg",
    imageAlt: "Sealed temperature-controlled pharmacy delivery package",
    icon: "bi-box-seam",
    explanation: {
      whatItIs:
        "Medicine Packing & Delivery covers the preparation, protective packaging, and doorstep dispatch of authorized prescription orders and eligible healthcare essentials.",
      whyNeeded:
        "Medicines and healthcare supplies require careful handling and protective packaging to help preserve product integrity during transit.",
      howProvided:
        "Once applicable verification and ordering steps are completed, items are packed safely in temperature-controlled packaging and arranged for doorstep delivery.",
      whatToExpect:
        "Pharmacy Meridian highlights under-4-hour express dispatch for eligible orders. Please note that dispatch time (when an order leaves the pharmacy) is distinct from final doorstep delivery time.",
      scopeNote:
        "Live GPS courier tracking, exact regional coverage maps, and guaranteed delivery-hour promises are not claimed unless confirmed during order confirmation."
    },
    steps: [
      {
        num: "01",
        title: "Order readiness check",
        desc: "Packing begins only after applicable OTC checkout or licensed pharmacist verification is complete."
      },
      {
        num: "02",
        title: "Protective & temperature-controlled packing",
        desc: "Medicines are packed safely in temperature-controlled packaging to help protect them in transit."
      },
      {
        num: "03",
        title: "Express dispatch preparation",
        desc: "Confirmed orders are queued for dispatch (under 4 hours dispatch where applicable)."
      },
      {
        num: "04",
        title: "Doorstep delivery",
        desc: "Your package is delivered to the street address, city, and pincode provided with your order."
      }
    ],
    requirements: [
      "Completed checkout or pharmacist-verified prescription",
      "Accurate street address, city, and pincode",
      "Reachable phone number for dispatch confirmation"
    ],
    features: [
      "Safe, organized medicine packing",
      "Temperature-controlled packaging",
      "Under-4-hour dispatch (separate from final delivery time)",
      "Direct doorstep delivery arrangement"
    ],
    faqs: [
      {
        q: "Does under-4-hour dispatch mean delivery arrives within 4 hours?",
        a: "No. Dispatch time refers to when the verified order is prepared and handed over for dispatch; final doorstep delivery time is confirmed separately."
      },
      {
        q: "How are medicines protected during transit?",
        a: "Orders are packed safely using temperature-controlled packaging."
      },
      {
        q: "Is live courier tracking available on the website?",
        a: "Live automated order-tracking is not currently active; our pharmacy team confirms dispatch timing via your contact number."
      }
    ],
    ctaLabel: "Explore Available Medicines",
    ctaAction: "link",
    ctaUrl: "categories.html",
    secondaryLabel: "Upload a Prescription",
    secondaryUrl: "service-details.html?service=prescription-upload"
  }
];
