import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/ThemeContext";
import Script from "next/script";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
});

const BASE_URL = 'https://muhammad-ayan-khan.vercel.app';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#4fd18b' },
    { media: '(prefers-color-scheme: light)', color: '#047857' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  title: {
    default: "Muhammad Ayan Khan | Backend Software Engineer (Java, Spring Boot, Grails)",
    template: "%s | Muhammad Ayan Khan",
  },
  description:
    "Backend Software Engineer specializing in Java, Spring Boot, Groovy/Grails, and SOAP/REST APIs, with Flutter mobile and applied ML experience. Based in Pakistan (PKT, UTC+5), open to remote roles.",

  keywords: [
    "Muhammad Ayan Khan",
    "Backend Software Engineer",
    "Java Backend Developer",
    "Spring Boot Developer",
    "Groovy Grails Developer",
    "SOAP REST API Engineer",
    "Java 21 Migration",
    "Flutter Developer",
    "Remote Backend Engineer PKT",
    "ArticuliCare",
  ],

  authors: [{ name: "Muhammad Ayan Khan", url: BASE_URL }],
  creator: "Muhammad Ayan Khan",
  publisher: "Muhammad Ayan Khan",

  alternates: {
    canonical: BASE_URL,
  },

  openGraph: {
    title: "Muhammad Ayan Khan | Backend Software Engineer (Java, Spring Boot, Grails)",
    description:
      "Backend Software Engineer specializing in Java, Spring Boot, Groovy/Grails, and SOAP/REST APIs, alongside Flutter and applied ML projects. Open to remote roles (PKT, UTC+5).",
    url: BASE_URL,
    siteName: "Muhammad Ayan Khan Portfolio",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image.png",
        secureUrl: `${BASE_URL}/opengraph-image.png`,
        width: 1200,
        height: 630,
        alt: "Muhammad Ayan Khan - Backend Software Engineer Portfolio",
        type: "image/png",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Muhammad Ayan Khan | Backend Software Engineer (Java, Spring Boot, Grails)",
    description:
      "Backend Software Engineer specializing in Java, Spring Boot, Groovy/Grails, and SOAP/REST APIs. Open to remote roles (PKT, UTC+5).",
    images: ["/opengraph-image.png"],
  },

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  manifest: "/manifest.json",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  verification: {
    google: "3c3f9f1308fd91bb",
  },

  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`scroll-smooth ${plusJakartaSans.variable} ${outfit.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('theme');
                  var isDark = stored ? stored === 'dark' : (window.matchMedia('(prefers-color-scheme: dark)').matches);
                  if (isDark) {
                    document.documentElement.classList.add('dark');
                    document.documentElement.classList.remove('light');
                    document.documentElement.style.colorScheme = 'dark';
                  } else {
                    document.documentElement.classList.add('light');
                    document.documentElement.classList.remove('dark');
                    document.documentElement.style.colorScheme = 'light';
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="antialiased custom-scrollbar">
        <ThemeProvider>{children}</ThemeProvider>

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-8J93HDK4N3"
          strategy="lazyOnload"
        />
        <Script id="ga-config" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-8J93HDK4N3');
          `}
        </Script>
      </body>
    </html>
  );
}
