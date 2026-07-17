import "./globals.css";

import localFont from "next/font/local";
import { Ysabeau, Karla } from "next/font/google";
import Head from "next/head";
import { AppProps } from "next/app";
import { AnimatePresence, motion } from "motion/react";
import { ThemeProvider } from "next-themes";

const ysabeau = Ysabeau({
  subsets: ["latin"],
  style: "italic",
  variable: "--font-ysabeau",
});

const karla = Karla({
  subsets: ["latin"],
  variable: "--font-karla",
});

const helveticaNeue = localFont({
  weight: "300",
  src: [
    {
      path: "../fonts/helvetica-neue/HelveticaNeueLight.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../fonts/helvetica-neue/HelveticaNeueRoman.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/helvetica-neue/HelveticaNeueMedium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/helvetica-neue/HelveticaNeueBold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../fonts/helvetica-neue/HelveticaNeueItalic.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../fonts/helvetica-neue/HelveticaNeueMediumItalic.otf",
      weight: "500",
      style: "italic",
    },
  ],
  variable: "--font-helvetica-neue",
});

const SITE_URL = "https://valentinositorus.com";
const SITE_NAME = "Valentino Laurenz Sitorus";
const SITE_DESCRIPTION =
  "Founder and full-stack developer building AI products. Self-taught builder obsessed with clean design and great user experiences.";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        {/* Primary Meta */}
        <title>{SITE_NAME} — Founder & Full-Stack Developer</title>
        <meta name="description" content={SITE_DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="author" content={SITE_NAME} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={SITE_URL} />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:title" content={SITE_NAME} />
        <meta property="og:description" content={SITE_DESCRIPTION} />
        <meta property="og:image" content={`${SITE_URL}/favicon.png`} />
        <meta property="og:image:width" content="800" />
        <meta property="og:image:height" content="800" />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:locale" content="en_US" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={SITE_NAME} />
        <meta name="twitter:description" content={SITE_DESCRIPTION} />
        <meta name="twitter:image" content={`${SITE_URL}/favicon.png`} />

        {/* Favicon */}
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/favicon.png" />
        <meta name="theme-color" content="#ffffff" />
      </Head>

      {/* Structured Data — Person */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: SITE_NAME,
            alternateName: "Valen Lang",
            url: SITE_URL,
            image: `${SITE_URL}/favicon.png`,
            jobTitle: "Founder & Full-Stack Developer",
            description: SITE_DESCRIPTION,
            email: "valenlangia@gmail.com",
            sameAs: ["https://github.com/deloney-web"],
            knowsAbout: [
              "Full-Stack Development",
              "AI Products",
              "Web Development",
              "Frontend Engineering",
              "UI/UX Design",
            ],
            alumniOf: {
              "@type": "Organization",
              name: "Self-Taught",
            },
            worksFor: [
              {
                "@type": "Organization",
                name: "Jadi Fluent",
                url: "https://jadifluent.com",
              },
              {
                "@type": "Organization",
                name: "Outcomp Studio",
              },
            ],
          }),
        }}
      />

      {/* Structured Data — WebSite */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE_NAME,
            url: SITE_URL,
            description: SITE_DESCRIPTION,
            author: {
              "@type": "Person",
              name: SITE_NAME,
            },
          }),
        }}
      />

      <div
        className={`${helveticaNeue.variable} ${ysabeau.variable} ${karla.variable} @container/screen h-full w-full font-sans antialiased`}
      >
        <ThemeProvider>
          {/* Sun rays */}
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 0.2,
            }}
            transition={{
              duration: 2,
              ease: [0.26, 1, 0.6, 1],
            }}
            className="fixed top-0 left-0 z-[-3] flex h-screen w-screen flex-col items-center justify-center gap-32 bg-gradient-to-l from-[#121212] to-white to-75%"
            style={{
              maskImage:
                "linear-gradient(to right, rgba(0,0,0,0) 30%, rgba(0,0,0,1) 40%, rgba(0,0,0,1) 100%)",
            }}
          >
            <div
              className="bg-background z-[-2] mt-80 ml-[50vw] min-h-34 w-[200vw] blur-md"
              style={{
                animation: "sway 7s infinite",
              }}
            />
            <div
              className="bg-background z-[-2] mt-48 ml-[50vw] min-h-30 w-[200vw] blur-md"
              style={{
                animation: "sway 6s infinite",
              }}
            />
            <div
              className="bg-background z-[-2] mt-18 ml-[50vw] min-h-64 w-[200vw] blur-md"
              style={{
                animation: "sway 8s infinite",
              }}
            />
          </motion.div>

          <motion.main
            initial={{
              opacity: 0,
              scale: 0.98,
              filter: "blur(4px)",
            }}
            animate={{
              opacity: 1,
              scale: 1,
              filter: "blur(0px)",
            }}
            transition={{
              duration: 1,
              ease: [0.26, 1, 0.6, 1],
            }}
            layout
            className="relative max-sm:h-[100svh] max-sm:overflow-y-auto"
          >
            <AnimatePresence mode="popLayout">
              <Component {...pageProps} />
            </AnimatePresence>
          </motion.main>
        </ThemeProvider>
      </div>
    </>
  );
}
