import { clinicConfig } from "../../../clinic.config";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "";

export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: clinicConfig.name,
    description: clinicConfig.defaultMetaDescription,
    telephone: clinicConfig.phoneDisplay,
    email: clinicConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: clinicConfig.address,
      addressLocality: clinicConfig.city,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "21:00",
    },
    url: baseUrl,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
