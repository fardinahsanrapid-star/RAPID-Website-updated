
// Single source of truth for navbar, slider, and Section 2 policy briefs.
// Add publication URLs in policyBriefs[].href when official article pages are available.
window.SITE_DATA = {
  "logo": "./assets/images/img-01.webp",
  "logoAlt": "RAPID - Empowering Development",
  "defaultSlide": 0,
  "slideDelay": 5500,
  "mainNavigation": [
    {
      "label": "Home",
      "href": "./index.html#top"
    },
    {
      "label": "RAPID Profile",
      "href": "./index.html#section2",
      "items": [
        {
          "label": "RAPID At a Glance",
          "href": "./rapid-at-a-glance/index.html"
        },
        {
          "label": "Our Team",
          "href": "./our-team/index.html"
        },
        {
          "label": "Policies",
          "href": "./policies/index.html"
        },
        {
          "label": "Contact Us",
          "href": "./contact/index.html"
        }
      ]
    },
    {
      "label": "Research & Advocacy",
      "href": "./index.html#section2",
      "items": [{ "label": "RAPID Projects", "href": "./rapid-projects/index.html" }, { "label": "RAPID Spotlight", "href": "./rapid-spotlight/index.html" }]
    },
    {
      "label": "Publications",
      "href": "./publications/index.html",
      "items": [{ "label": "Policy Briefs", "href": "./policy-briefs/index.html" }, { "label": "Working Papers", "href": "./working-papers/index.html" }, { "label": "Reports / Summaries", "href": "./reports/index.html" }]
    },
    {
      "label": "News & Events",
      "href": "./index.html#top",
      "items": [{ "label": "RAPID Monthly Newsletter", "href": "./rapid-monthly-newsletter/index.html" }]
    }
  ],
  "slides": [
    {
      "title": "Inception Meeting",
      "description": "An Integrated Study to Achieve the Goals and Objectives of National Tariff Policy 2023 of Bangladesh",
      "image": "./assets/images/img-02.png",
      "imageAlt": "RAPID Inception Meeting"
    },
    {
      "title": "Validation Workshop",
      "description": "Workers in the Textile Recycling Value Chain, Bangladesh",
      "image": "./assets/images/img-25.webp",
      "imageAlt": "RAPID Validation Workshop"
    },
    {
      "title": "Consultation Workshop",
      "description": "Consultation workshop highlights and stakeholder discussion.",
      "image": "./assets/images/img-26.webp",
      "imageAlt": "RAPID Consultation Workshop"
    }
  ],
  // Supplied organization logos for the Section 3 partnership marquee.
  "trustedLogos": [
    {
      "name": "Friedrich Ebert Stiftung",
      "slug": "fes",
      "image": "./assets/images/img-27.webp"
    },
    {
      "name": "International Labour Organization",
      "slug": "ilo",
      "image": "./assets/images/img-28.webp"
    },
    {
      "name": "United Nations Development Programme",
      "slug": "undp",
      "image": "./assets/images/img-29.webp"
    },
    {
      "name": "UNICEF",
      "slug": "unicef",
      "image": "./assets/images/img-30.webp"
    },
    {
      "name": "World Bank",
      "slug": "world-bank",
      "image": "./assets/images/img-31.webp"
    },
    {
      "name": "Government of Bangladesh",
      "slug": "bangladesh-gov",
      "image": "./assets/images/img-32.webp"
    }
  ],
  "policyBriefs": [
    {
      "id": "brief-01",
      "type": "POLICY BRIEF",
      "month": "May 2026",
      "datetime": "2026-05",
      "title": "Does Currency Depreciation Still Improve Export Competitiveness? Evidence from Bangladesh’s US Dollar-Invoiced Exports",
      "href": "https://drive.google.com/file/d/1vjuOWkIokJOCTtEeZjBHCWnxDlGwkEuw/view?usp=drive_link",
      "image": "./assets/images/Policy%20Brief/policy%20may%202026.png",
      "image8k": "./assets/images/Policy%20Brief/policy%20may%202026.png"
    },
    {
      "id": "brief-02",
      "type": "POLICY BRIEF",
      "month": "June 2026",
      "datetime": "2026-06",
      "title": "Closing Bangladesh’s Gender Wage Gap: Beyond Education and Skills",
      "href": "https://drive.google.com/file/d/1JxNQ_j7c_Olc89f9smkVMMzz--sn0Kkj/view?usp=drive_link",
      "image": "./assets/images/Policy%20Brief/policy%20june%202026.png",
      "image8k": "./assets/images/Policy%20Brief/policy%20june%202026.png"
    },
    {
      "id": "brief-03",
      "type": "POLICY BRIEF",
      "month": "October 2026",
      "datetime": "2026-10",
      "title": "A Decade of Social Protection Reform in Bangladesh: What Did the NSSS Achieve?",
      "href": "https://drive.google.com/file/d/10Br8mnmRNbtdE7ei_i65uii7PSL8DGFn/view?usp=drive_link",
      "image": "./assets/images/Policy%20Brief/policy%20october%202026.png",
      "image8k": "./assets/images/Policy%20Brief/policy%20october%202026.png"
    },
    {
      "id": "brief-04",
      "type": "POLICY BRIEF",
      "month": "July 2026",
      "datetime": "2026-07",
      "title": "Untapped Revenue Potential in Bangladesh: Tax Compliance, Equity and Reform",
      "href": "https://drive.google.com/file/d/1iz2RISoOhy51hLVOa77D9RSpTT9GFqDR/view?usp=drive_link",
      "image": "./assets/images/Policy%20Brief/policy%20july%202026.png",
      "image8k": "./assets/images/Policy%20Brief/policy%20july%202026.png"
    },
    {
      "id": "brief-05",
      "type": "POLICY BRIEF",
      "month": "August 2026",
      "datetime": "2026-08",
      "title": "GSSS Bond Market Development and Sustainable Capital Mobilisation in Bangladesh",
      "href": "https://drive.google.com/file/d/19q9sU2QFBPQzyIAOUCLRozd9vNKab_aB/view",
      "image": "./assets/images/Policy%20Brief/policy%20august%202026.png",
      "image8k": "./assets/images/Policy%20Brief/policy%20august%202026.png"
    },
    {
      "id": "brief-06",
      "type": "POLICY BRIEF",
      "month": "March 2026",
      "datetime": "2026-03",
      "title": "Digital Product Passports and the Future of Market Access: Strategic Challenges for Bangladesh in the EU’s Emerging Regulatory Regime",
      "href": "https://drive.google.com/file/d/1n2qcXFzntRacEE1f_ZdG5vGUWae7isEV/view?usp=drive_link",
      "image": "./assets/images/Policy%20Brief/policy%20march%202026.png",
      "image8k": "./assets/images/Policy%20Brief/policy%20march%202026.png"
    }
  ],
  "workingPapers": [
    {
      "id": "wp-social-protection-march-2026",
      "month": "March 2026",
      "title": "A Critical Juncture for Social Protection: Analysing the Economic Impacts of Bangladesh’s Family Card Programme",
      "image": "./assets/images/img-38.webp",
      "image8k": "./assets/images/img-38.webp"
    },
    {
      "id": "wp-export-pricing-may-2026",
      "month": "May 2026",
      "title": "Export Pricing in Preferential and Non-Preferential Markets: Firm-Level Evidence from Bangladesh’s Apparel Exports in the Context of LDC Graduation",
      "image": "./assets/images/img-39.webp",
      "image8k": "./assets/images/img-39.webp"
    },
    {
      "id": "wp-missing-revenues-june-2026",
      "month": "June 2026",
      "title": "Missing Revenues in Bangladesh: Tax Potential, Gaps, and Distributional Consequences",
      "image": "./assets/images/img-40.webp",
      "image8k": "./assets/images/img-40.webp"
    },
    {
      "id": "wp-rcep-april-2026",
      "month": "April 2026",
      "title": "Assessing the Potential Economic Impact of RCEP Accession: A Quantitative Analysis",
      "image": "./assets/images/img-41.webp",
      "image8k": "./assets/images/img-41.webp"
    },
    {
      "id": "wp-tariff-pass-through-february-2026",
      "month": "February 2026",
      "title": "Assessing Tariff and Exchange Rate Pass-through in Apparel Export Prices in the European Union: LDC Graduation Implications for Bangladesh",
      "image": "./assets/images/img-42.webp",
      "image8k": "./assets/images/img-42.webp"
    },
    {
      "id": "wp-income-taxation-january-2026",
      "month": "January 2026",
      "title": "Effective Income Taxation and Fiscal Capacity in Developing Economies: Evidence from Bangladesh",
      "image": "./assets/images/img-43.webp",
      "image8k": "./assets/images/img-43.webp"
    },
    {
      "id": "wp-direct-taxation-january-2023",
      "month": "January 2023",
      "title": "Using Direct Taxation to Boost Revenue and Tackle Inequality: A Political Economy Analysis",
      "image": "./assets/images/img-44.webp",
      "image8k": "./assets/images/img-44.webp"
    }
  ],
  "videos": [
    {
      "id": "digital-product-passport",
      "title": "Digital Product Passport: Bangladesh RMG Ready?",
      "category": "Digital Product Passports",
      "image": "./assets/images/img-45.webp",
      "image8k": "./assets/images/img-45.webp",
      "youtubeUrl": null
    },
    {
      "id": "inflation-vs-wage-growth",
      "title": "Inflation vs Wage Growth: Bangladesh 2021–2026",
      "category": "Economy & Wages",
      "image": "./assets/images/img-46.webp",
      "image8k": "./assets/images/img-46.webp",
      "youtubeUrl": null
    },
    {
      "id": "nobel-prize-economics-2026",
      "title": "Nobel Prize in Economics 2026",
      "category": "Research Insights",
      "image": "./assets/images/img-47.png",
      "image8k": "./assets/images/img-47.png",
      "youtubeUrl": null
    },
    {
      "id": "urban-poor-bangladesh",
      "title": "Can Bangladesh Protect Its Urban Poor?",
      "category": "Social Protection",
      "image": "./assets/images/img-48.webp",
      "image8k": "./assets/images/img-48.webp",
      "youtubeUrl": null
    },
    {
      "id": "rural-urban-poverty",
      "title": "Escaping Poverty at Different Speeds: Rural vs Urban Bangladesh",
      "category": "Poverty & Inequality",
      "image": "./assets/images/img-49.webp",
      "image8k": "./assets/images/img-49.webp",
      "youtubeUrl": null
    },
    {
      "id": "uk-dcts-decision",
      "title": "UK DCTS Decision: A Turning Point for Bangladesh’s LDC Graduation",
      "category": "Trade & Development",
      "image": "./assets/images/img-50.webp",
      "image8k": "./assets/images/img-50.webp",
      "youtubeUrl": null
    },
    {
      "id": "rapid-year-in-review",
      "title": "RAPID Year in Review 2025",
      "category": "Highlights",
      "image": "./assets/images/img-51.webp",
      "image8k": "./assets/images/img-51.webp",
      "youtubeUrl": null
    },
    {
      "id": "ai-and-jobs",
      "title": "Will Your Job Survive AI?",
      "category": "Technology & Labour",
      "image": "./assets/images/img-52.webp",
      "image8k": "./assets/images/img-52.webp",
      "youtubeUrl": null
    },
    {
      "id": "research-findings",
      "title": "Shocking Truths: The Research Findings That Surprised Our Researchers",
      "category": "Evidence & Insights",
      "image": "./assets/images/img-53.webp",
      "image8k": "./assets/images/img-53.webp",
      "youtubeUrl": null
    }
  ]
};

