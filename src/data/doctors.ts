import type { Doctor } from "@/types/content";

/**
 * Physician profiles. ⚠️ DUMMY DATA — names, credentials and bios are placeholders
 * for layout only and must be replaced with the clinic's approved profiles.
 * ⚠️ Photos are free Unsplash STOCK images of models, NOT real Aurelia physicians
 * (credit kept for our records). Replace with the clinic's own headshots before launch.
 * `photo` is optional; without it a branded monogram is shown.
 */
export const doctors: readonly Doctor[] = [
  {
    slug: "michael-turner",
    name: "Dr. Michael Turner",
    credentials: "MD, CCFP",
    title: "Family Physician",
    serviceSlugs: ["family-medicine"],
    yearsOfExperience: 15,
    shortBio:
      "A family physician focused on preventive care and long-term relationships with patients of all ages.",
    bio: [
      "Dr. Turner has practised family medicine for more than fifteen years, caring for patients from infancy to their senior years.",
      "He believes in unhurried appointments, clear explanations and shared decision-making, and has a special interest in chronic disease prevention.",
    ],
    focusAreas: [
      "Preventive care",
      "Chronic disease management",
      "Men's health",
      "Care coordination",
    ],
    languages: ["English"],
    education: ["MD — University of Alberta", "Family Medicine Residency — University of Calgary"],
    acceptingNewPatients: true,
    photo: {
      src: "/images/doctors/michael-turner.jpg",
      alt: "Portrait of Dr. Michael Turner, family physician",
      width: 1000,
      height: 1250,
      blurDataURL:
        "data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAADwAQCdASoMAA8AA4BaJZQCw7DdBwhy9IAA/vYOXbY2O9kB+snRbxiiKx075z3qfUU+oGI6sMvfgAAA",
      credit: "SoyBreno — https://unsplash.com/photos/CORK6SU1a_w",
    },
    featured: true,
    order: 1,
  },
  {
    slug: "priya-sharma",
    name: "Dr. Priya Sharma",
    credentials: "MD, FRCPC",
    title: "Respirologist",
    serviceSlugs: ["respirology"],
    yearsOfExperience: 12,
    shortBio: "A respirologist dedicated to helping patients breathe easier and live more fully.",
    bio: [
      "Dr. Sharma is a Royal College–certified respirologist with over twelve years of experience in asthma, COPD and interstitial lung disease.",
      "She is passionate about patient education and works closely with family physicians to provide seamless, coordinated care.",
    ],
    focusAreas: ["Asthma", "COPD", "Interstitial lung disease", "Pulmonary function testing"],
    languages: ["English", "Hindi", "Punjabi"],
    education: [
      "MD — University of Toronto",
      "Internal Medicine & Respirology — McGill University",
    ],
    acceptingNewPatients: true,
    photo: {
      src: "/images/doctors/priya-sharma.jpg",
      alt: "Portrait of Dr. Priya Sharma, respirologist",
      width: 1000,
      height: 1250,
      blurDataURL:
        "data:image/webp;base64,UklGRn4AAABXRUJQVlA4IHIAAABQAgCdASoMAA8AA4BaJbACdAYwxbaGddZOY4AA/r9hCQhZFxXpVYb3EW97VBFiI/XCW0VZ+nMQ/XICu8gV4wJFerd+/FvnFi1dCNAgqQFmgn5JEZVW5cxJHvAXKy+k/+1mqrSOTvwJVen6CZNTcmugAAA=",
      credit: "Fotos — https://unsplash.com/photos/H9lg5Noj660",
    },
    featured: true,
    order: 2,
  },
  {
    slug: "jennifer-lee",
    name: "Dr. Jennifer Lee",
    credentials: "MD, FRCPC",
    title: "Child Psychiatrist",
    serviceSlugs: ["child-psychiatry"],
    yearsOfExperience: 10,
    shortBio:
      "A child and adolescent psychiatrist who partners with families to help young people thrive.",
    bio: [
      "Dr. Lee has a decade of experience supporting children and teens with anxiety, mood, attention and developmental concerns.",
      "Her approach is warm, collaborative and family-centred, bringing together parents, schools and family physicians.",
    ],
    focusAreas: ["Anxiety", "ADHD", "Mood disorders", "Family-centred care"],
    languages: ["English", "Mandarin"],
    education: [
      "MD — University of British Columbia",
      "Psychiatry Residency — University of Alberta",
    ],
    acceptingNewPatients: true,
    photo: {
      src: "/images/doctors/jennifer-lee.jpg",
      alt: "Portrait of Dr. Jennifer Lee, child psychiatrist",
      width: 1000,
      height: 1250,
      blurDataURL:
        "data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAAAwAgCdASoMAA8AA4BaJQBOgCIND8M4j0690AD+6JQ2KJ6W6bgMfA7fUZdDgRsJ2Y5IXZMnH6XT23LIg9PDm4uM5N33PKNpb+ScMN085NXgcqOu+jhtmTUAAAA=",
      credit: "Jk Imperial — https://unsplash.com/photos/NzbLUXCtYbY",
    },
    featured: true,
    order: 3,
  },
  {
    slug: "arjun-mehta",
    name: "Dr. Arjun Mehta",
    credentials: "MD, FRCPC",
    title: "Internist",
    serviceSlugs: ["internal-medicine"],
    yearsOfExperience: 14,
    shortBio: "An internist who brings clarity to complex, multi-system medical conditions.",
    bio: [
      "Dr. Mehta has fourteen years of experience in general internal medicine, with a focus on complex chronic disease.",
      "He values thorough assessment and clear communication, and co-manages care closely with referring physicians.",
    ],
    focusAreas: [
      "Complex chronic disease",
      "Diabetes",
      "Cardiovascular risk",
      "Pre-operative assessment",
    ],
    languages: ["English", "Hindi", "Gujarati"],
    education: ["MD — Western University", "Internal Medicine Residency — University of Calgary"],
    acceptingNewPatients: false,
    photo: {
      src: "/images/doctors/arjun-mehta.jpg",
      alt: "Portrait of Dr. Arjun Mehta, internist",
      width: 1000,
      height: 1250,
      blurDataURL:
        "data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAAAwAgCdASoMAA8AA4BaJQBOgMWRtpytGm7OwAD+Cb4sKPZePx5Nq3cxbkO8tEda1GRdKmfIFmZ7kWzVZ7w9qtfJ/jC5jJyuTeiqTdpP85yeiDC3b1LQFKKLuAA=",
      credit: "Usman Yousaf — https://unsplash.com/photos/pTrhfmj2jDA",
    },
    featured: true,
    order: 4,
  },
];
