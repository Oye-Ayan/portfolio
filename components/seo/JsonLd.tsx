/**
 * JsonLd.tsx - Structured Data for Search Engines
 * Synchronized strictly with on-page portfolio content and privacy settings.
 */

export default function JsonLd() {
  const baseUrl = 'https://muhammad-ayan-khan.vercel.app';
  const now = new Date().toISOString();

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${baseUrl}/#person`,
    name: 'Muhammad Ayan Khan',
    givenName: 'Muhammad Ayan',
    familyName: 'Khan',
    jobTitle: 'Backend Software Engineer (Java, Spring Boot, Groovy/Grails)',
    description:
      'Backend Software Engineer specializing in Java, Spring Boot, Groovy/Grails, and SOAP/REST APIs, with cross-platform Flutter and applied ML experience. Based in Pakistan (PKT, UTC+5) and open to remote roles.',
    url: baseUrl,
    email: 'mailto:ayan.dev@yahoo.com',
    image: `${baseUrl}/web-app-manifest-512x512.png`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Wah Cantt',
      addressRegion: 'Punjab',
      addressCountry: 'PK',
    },
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'COMSATS University Islamabad, Wah Campus',
      url: 'https://www.comsats.edu.pk',
    },
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'degree',
      name: 'Bachelor of Science in Software Engineering',
      educationalLevel: 'Bachelor',
      recognizedBy: {
        '@type': 'EducationalOrganization',
        name: 'COMSATS University Islamabad',
      },
    },
    hasOccupation: {
      '@type': 'Occupation',
      name: 'Backend Software Engineer',
      occupationLocation: {
        '@type': 'Country',
        name: 'Pakistan',
      },
      description:
        'Builds and maintains Java, Spring Boot, and Groovy/Grails backend services with SOAP and REST API integrations, alongside Flutter mobile applications.',
      skills: [
        'Java',
        'Spring Boot',
        'Groovy',
        'Grails',
        'SOAP',
        'REST APIs',
        'MySQL',
        'Flutter',
        'Dart',
        'Python',
      ],
    },
    worksFor: {
      '@type': 'Organization',
      name: 'eConceptions',
      url: 'https://www.econceptions.mobi',
    },
    knowsAbout: [
      'Java',
      'Java 21',
      'Spring Boot',
      'Groovy',
      'Grails',
      'SOAP APIs',
      'REST APIs',
      'MySQL',
      'Flutter',
      'Dart',
      'Firebase',
      'Supabase',
      'Python',
      'Machine Learning',
      'Backend Engineering',
    ],
    sameAs: [
      'https://github.com/Oye-Ayan',
      'https://www.linkedin.com/in/muhammadayankhan/',
    ],
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    url: baseUrl,
    name: 'Muhammad Ayan Khan | Backend Software Engineer',
    description:
      'Portfolio of Muhammad Ayan Khan, Backend Software Engineer specializing in Java, Spring Boot, Groovy/Grails, and SOAP/REST APIs. Open to remote roles (PKT, UTC+5).',
    author: { '@id': `${baseUrl}/#person` },
    publisher: { '@id': `${baseUrl}/#person` },
    inLanguage: 'en-US',
  };

  const profilePageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${baseUrl}/#profilepage`,
    url: baseUrl,
    name: 'Muhammad Ayan Khan | Backend Software Engineer',
    description:
      'Portfolio featuring backend engineering work in Java, Spring Boot, and Groovy/Grails alongside Flutter and applied ML projects.',
    mainEntity: { '@id': `${baseUrl}/#person` },
    dateCreated: '2024-08-15T00:00:00Z',
    dateModified: now,
    inLanguage: 'en-US',
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'Projects', item: `${baseUrl}/#projects` },
      { '@type': 'ListItem', position: 3, name: 'Experience', item: `${baseUrl}/#experience` },
      { '@type': 'ListItem', position: 4, name: 'Contact', item: `${baseUrl}/#contact` },
    ],
  };

  const projectsSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Lead Projects by Muhammad Ayan Khan',
    description: 'Featured software engineering case studies by Muhammad Ayan Khan.',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'NTS Online Testing & Assessment Portal',
        description:
          'Online testing and assessment platform built with Spring Boot REST APIs and React, scaled for high-concurrency candidate test sessions.',
        url: `${baseUrl}/#projects`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'ArticuliCare',
        description:
          'Speech articulation screening application pairing a Flutter mobile client with MFCC audio feature extraction and an SVM classifier.',
        url: `${baseUrl}/#projects`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsSchema) }}
      />
    </>
  );
}
