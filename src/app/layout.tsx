import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Archivo } from "next/font/google";



export const metadata: Metadata = {
  title: 'Bright Housekeeping Services | Premium Cleaning for Your Home & Office',
  description: 'Experience sparkling clean results with Bright Housekeeping Services. We offer professional, reliable, and tailored cleaning solutions for residential and commercial clients.',
  keywords: ["cleaning service, housekeeping, home cleaning, office cleaning, deep clean, move-in/out cleaning, professional cleaners, Bright Housekeeping, [Your City] cleaning"],
  openGraph: {
    "title": "Bright Housekeeping Services | Premium Cleaning for Your Home & Office",
    "description": "Experience sparkling clean results with Bright Housekeeping Services. We offer professional, reliable, and tailored cleaning solutions for residential and commercial clients.",
    "url": "https://www.brighthousekeeping.com",
    "siteName": "Bright Housekeeping Services",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/young-adult-moving-into-new-home_23-2149199032.jpg",
        "alt": "Sparkling clean modern living room"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Bright Housekeeping Services | Premium Cleaning for Your Home & Office",
    "description": "Experience sparkling clean results with Bright Housekeeping Services. We offer professional, reliable, and tailored cleaning solutions for residential and commercial clients.",
    "images": [
      "http://img.b2bpic.net/free-photo/young-adult-moving-into-new-home_23-2149199032.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${archivo.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
