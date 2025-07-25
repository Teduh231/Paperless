
export const slugify = (text: string) => {
  return text
    .toString()
    .toLowerCase()
    .replace(/\s+/g, '-') // Replace spaces with -
    .replace(/[^\w-]+/g, '') // Remove all non-word chars
    .replace(/--+/g, '-') // Replace multiple - with single -
    .replace(/^-+/, '') // Trim - from start of text
    .replace(/-+$/, ''); // Trim - from end of text
};

export const blogPosts = [
  {
    title: "The Future of AI in Healthcare",
    excerpt: "Discover how artificial intelligence is set to revolutionize patient care, diagnostics, and hospital management.",
    content: "The integration of Artificial Intelligence (AI) in healthcare is no longer a futuristic concept but a present-day reality that is reshaping the industry. From predictive analytics that can foresee disease outbreaks to AI-powered diagnostic tools that enhance the accuracy of radiologists, the applications are vast and transformative. AI algorithms are helping to personalize treatment plans, optimize hospital workflows, and accelerate drug discovery. As we move forward, the collaboration between human expertise and machine intelligence promises a future where healthcare is more predictive, preventive, personalized, and participatory. This technological leap is not just about efficiency; it's about saving lives and improving the quality of patient care on a global scale.",
    image: "https://res.cloudinary.com/dxxtngqrt/image/upload/v1753430154/Gemini_Generated_Image_p1x6jdp1x6jdp1x6_m69yab.png",
    "data-ai-hint": "AI healthcare",
    author: "Dr. Evelyn Reed",
    date: "2024-07-20",
  },
  {
    title: "Streamlining Clinical Workflows with Tech",
    excerpt: "Learn how modern technology can reduce administrative burdens and allow clinicians to focus on what matters most: patients.",
    content: "In today's fast-paced healthcare environment, clinicians are often bogged down by administrative tasks, taking valuable time away from patient interaction. Modern technology offers a powerful solution to streamline these complex clinical workflows. Electronic Health Records (EHRs), automated billing systems, and AI-powered scribes can significantly reduce the time spent on documentation and paperwork. By automating repetitive tasks, technology frees up healthcare professionals to focus on their primary mission: providing high-quality patient care. This shift not only improves job satisfaction among medical staff but also enhances patient safety and outcomes, creating a more efficient and effective healthcare ecosystem.",
    image: "https://res.cloudinary.com/dxxtngqrt/image/upload/v1753430156/Gemini_Generated_Image_8j7nxp8j7nxp8j7n_l4r1hd.png",
    "data-ai-hint": "clinic workflow",
    author: "Marcus Chen",
    date: "2024-07-15",
  },
  {
    title: "The Importance of User-Centric Design in MedTech",
    excerpt: "An exploration of why intuitive design is crucial for the adoption and success of new medical technologies.",
    content: "The most advanced medical technology is only effective if it is adopted and used correctly by healthcare professionals. This is where user-centric design comes into play. In MedTech, intuitive interfaces and seamless user experiences are not just a matter of convenience—they are critical for patient safety and clinical efficiency. A well-designed medical device or software application minimizes the learning curve, reduces the risk of human error, and integrates smoothly into existing workflows. By prioritizing the needs and feedback of clinicians throughout the development process, we can create MedTech solutions that are not only powerful and innovative but also practical and empowering for the end-users.",
    image: "https://res.cloudinary.com/dxxtngqrt/image/upload/v1753430158/Gemini_Generated_Image_msxxehmsxxehmsxx_w7geja.png",
    "data-ai-hint": "medical technology",
    author: "Isabella Rossi",
    date: "2024-07-10",
  },
    {
    title: "Cybersecurity in the Age of Digital Health Records",
    excerpt: "Protecting patient data is more critical than ever. We dive into the best practices for securing hospital information systems.",
    content: "As healthcare becomes increasingly digitized, the security of patient data has become a paramount concern. Digital health records, while offering immense benefits in terms of accessibility and efficiency, also present new vulnerabilities to cyber threats. Hospitals and healthcare organizations must adopt a robust, multi-layered cybersecurity strategy to protect sensitive information. This includes implementing strong access controls, regular security audits, staff training on phishing and social engineering, and end-to-end encryption. By making cybersecurity a top priority, we can ensure that we harness the full potential of digital health records while maintaining the trust and privacy of our patients.",
    image: "https://res.cloudinary.com/dxxtngqrt/image/upload/v1753430160/Gemini_Generated_Image_4bpm224bpm224bpm2_lq50yq.png",
    "data-ai-hint": "cybersecurity data",
    author: "Dr. Evelyn Reed",
    date: "2024-07-05",
  },
  {
    title: "Paperless vs. Less Paper: A Realistic Approach",
    excerpt: "Going completely paperless can be a daunting goal. We discuss a pragmatic approach to reducing paper in your healthcare facility.",
    content: "The dream of a completely paperless hospital is a powerful motivator, but for many facilities, it can feel like an unattainable goal. A more pragmatic and achievable strategy is to aim for a 'less paper' environment. This approach focuses on digitizing the most critical and paper-heavy workflows first, such as patient registration, clinical noting, and billing. By tackling the process in manageable stages, healthcare organizations can realize the benefits of digitization—such as improved efficiency, reduced costs, and better data access—without the overwhelming disruption of a complete overhaul. This incremental approach allows for a smoother transition, better staff adoption, and a sustainable path towards a more digital future.",
    image: "https://res.cloudinary.com/dxxtngqrt/image/upload/v1753430162/Gemini_Generated_Image_pxrynbpxrynbpxry_xlnfgn.png",
    "data-ai-hint": "paper documents",
    author: "Marcus Chen",
    date: "2024-06-28",
  },
  {
    title: "The ROI of a Modern Hospital Information System",
    excerpt: "Investing in a new HIS is a big decision. We break down the tangible and intangible returns you can expect.",
    content: "Investing in a modern Hospital Information System (HIS) is a significant financial commitment, but the return on investment (ROI) extends far beyond the balance sheet. Tangible returns are often seen in reduced operational costs, improved billing accuracy, and streamlined inventory management. However, the intangible benefits are equally, if not more, valuable. A modern HIS can lead to improved patient outcomes through better data access and clinical decision support, enhanced patient satisfaction through more efficient service, and increased staff morale by reducing administrative burdens. When evaluating the ROI of an HIS, it's crucial to consider this full spectrum of benefits to understand its true value to the organization.",
    image: "https://res.cloudinary.com/dxxtngqrt/image/upload/v1753430164/Gemini_Generated_Image_z9rprkz9rprkz9rp_qj3vsc.png",
    "data-ai-hint": "money investment",
    author: "Isabella Rossi",
    date: "2024-06-22",
  }
];

export const getBlogPostBySlug = (slug: string) => {
    return blogPosts.find(post => slugify(post.title) === slug);
}
