import { siteConfig } from "@/config/site";
import type { Doctor } from "@/types/content";

/**
 * Team members — physicians, nurse practitioners and clinic staff (client feedback, 20 Nov 2026).
 *  - Only include facts the clinic provided; optional fields stay empty until confirmed and the
 *    UI hides them. Education and years of experience are hidden for everyone
 *    (`doctorsPageContent.display`).
 *  - ⏳ No headshots yet — everyone shows the branded monogram (initials). Add `photo` once the
 *    clinic supplies real photos with written consent. Never use stock photos for real people.
 */
export const doctors: readonly Doctor[] = [
  {
    slug: "saima-tehsin",
    name: "Dr. Saima Tehsin",
    providerType: "physician",
    credentials: "MD, CCFP, MCPS, FCPS",
    title: "Family Physician",
    serviceSlugs: ["family-medicine"],
    shortBio: "A Family Physician with extensive experience in primary care.",
    bio: [
      "Dr. Saima Tehsin is a Family Physician with extensive experience in primary care. She holds an MD degree and Certification of the College of Family Physicians of Canada (CCFP).",
      "Her practice focuses on comprehensive patient-centred care including preventive health, assessment of acute concerns, ongoing management of chronic conditions and women's health issues including cervical cancer screening.",
      "Dr. Tehsin is committed to supporting the health and well-being of individuals and families through thoughtful, evidence-informed medical care.",
    ],
    focusAreas: [
      "Preventive health",
      "Assessment of acute concerns",
      "Chronic condition management",
      "Women's health & cervical cancer screening",
    ],
    languages: ["English", "Urdu", "Punjabi", "Hindi"],
    education: [],
    acceptingNewPatients: "yes",
    featured: true,
    order: 1,
  },
  {
    slug: "basma-salman",
    name: "Dr. Basma Salman",
    providerType: "physician",
    credentials: "MD, CCFP",
    title: "Family Physician",
    serviceSlugs: ["family-medicine"],
    shortBio: "A Family Physician providing comprehensive patient-centred primary care.",
    bio: [
      "Dr. Basma Salman is a Family Physician providing comprehensive patient-centred primary care. She holds an MD degree and certification of the College of Family Physicians of Canada (CCFP).",
      "Her clinical interests include preventive health, chronic disease management, musculoskeletal conditions and joint injection for arthritis and related conditions.",
      "Dr. Salman is committed to providing compassionate, evidence-informed care tailored to each patient's needs, with an emphasis on improving function, supporting long-term health and enhancing quality of life for individuals and families.",
    ],
    focusAreas: [
      "Preventive health",
      "Chronic disease management",
      "Musculoskeletal conditions",
      "Joint injections for arthritis",
    ],
    languages: ["English", "Urdu", "Hindi"],
    education: ["Certification in the College of Family Physicians of Canada (CCFP)"],
    acceptingNewPatients: "yes",
    featured: true,
    order: 2,
  },
  {
    slug: "jawaria-qureshi",
    name: "Dr. Jawaria Qureshi",
    providerType: "physician",
    credentials:
      "MD, MRCP(UK), PGCert MedEd, FEBPRM, CCT Physical & Rehabilitation Medicine and Stroke Medicine (UK)",
    title: "Physiatrist",
    // ⏳ Interim: no Physiatry / Physical & Rehabilitation Medicine service exists yet. Awaiting the
    // clinic's decision to add a new service or map her to an existing one.
    serviceSlugs: [],
    // Drafted from her bio — clinic to confirm.
    shortBio:
      "A physiatrist specialising in the rehabilitation of complex neurological and musculoskeletal conditions.",
    bio: [
      "Dr. Jawaria Qureshi is a physiatrist. Her clinical expertise encompasses rehabilitation of patients with complex neurological and musculoskeletal conditions, including spinal cord injuries, limb amputations and major trauma, as well as ultrasound-guided botulinum toxin injections for a range of clinical indications.",
    ],
    // Drafted from her bio — clinic to confirm.
    focusAreas: [
      "Neurological & musculoskeletal rehabilitation",
      "Spinal cord injury rehabilitation",
      "Limb amputation & prosthetic rehabilitation",
      "Major trauma rehabilitation",
      "Stroke medicine",
      "Ultrasound-guided botulinum toxin injections",
    ],
    languages: ["English", "Urdu", "Punjabi", "Hindi"],
    education: [],
    // Accepting new patients: the clinic's answer was cut off in the form — no badge until confirmed.
    featured: true,
    order: 3,
  },
  {
    slug: "tabitha-williams",
    name: "Tabitha Williams",
    providerType: "nurse-practitioner",
    credentials: "MN, NP", // existing — clinic to confirm
    title: "Nurse Practitioner",
    serviceSlugs: ["family-medicine"],
    shortBio:
      "A nurse practitioner delivering safe, accessible and individualized care, with a focus on prevention and health promotion.",
    bio: [
      "Tabitha Williams holds a Master of Nursing degree from Athabasca University and is committed to providing high-quality, patient-centered healthcare. Her approach to care emphasizes evidence-based practice, preventive health, health promotion, and the assessment and management of acute and chronic health conditions.",
      `As a Nurse Practitioner at ${siteConfig.name}, Tabitha contributes to the delivery of comprehensive and compassionate healthcare services. Her responsibilities include conducting patient assessments, developing individualized treatment plans, prescribing medications within her authorized scope of practice, providing patient education, and coordinating care with other healthcare professionals as appropriate.`,
      "Tabitha is dedicated to fostering trusting relationships with patients through effective communication, professionalism, and a holistic approach to healthcare. She values patient safety, ethical practice, continuity of care, and ongoing professional development.",
      `Through her role at ${siteConfig.name}, Tabitha supports the clinic's commitment to excellence in healthcare by delivering safe, accessible, and individualized care that promotes the health and well-being of the community.`,
    ],
    focusAreas: [
      "Preventive health & health promotion",
      "Acute and chronic condition management",
      "Individualized treatment plans",
      "Patient education & care coordination",
    ],
    languages: ["English"],
    education: ["Master of Nursing — Athabasca University"],
    // Accepting new patients: not specified by the clinic — no badge.
    featured: true,
    order: 4,
  },
  {
    slug: "bryttani-kendall",
    name: "Bryttani Kendall",
    providerType: "staff",
    credentials: "",
    title: "Clinic Manager",
    serviceSlugs: [],
    shortBio:
      "Oversees the daily operations of the clinic, with a focus on leadership, teamwork and efficiency.",
    bio: [
      `Bryttani oversees the daily operations of ${siteConfig.name}, bringing a strong background in medical administration and a passion for patient-centred care.`,
      "With a focus on leadership, teamwork, and efficiency, she is dedicated to creating a welcoming environment where patients feel valued and healthcare professionals feel supported.",
      `Bryttani takes pride in fostering a positive workplace culture and contributing to the continued growth and success of ${siteConfig.name}.`,
    ],
    focusAreas: [],
    languages: ["English"],
    education: [],
    acceptingNewPatients: "not-applicable",
    featured: true,
    order: 5,
  },
];
