import { Inter, Playfair_Display, IM_Fell_Great_Primer_SC } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import "flag-icons/css/flag-icons.css";
import { Analytics } from "@vercel/analytics/react";
import Script from "next/script"; 
import { GoogleAnalytics } from "@next/third-parties/google";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});
const fell = IM_Fell_Great_Primer_SC({
  variable: "--font-fell",
  weight: "400",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      suppressHydrationWarning
      className={`${inter.variable} ${playfair.variable} ${fell.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col bg-background text-foreground font-sans antialiased">
        {children}
        <Toaster position="bottom-center" duration={10000} richColors />
        <Analytics />
        <Script id="microsoft-clarity" strategy="afterInteractive">
  {`
    (function(c,l,a,r,i,t,y){
      c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "zxpzknwqvj");
  `}
</Script>
<GoogleAnalytics gaId="G-2EZMBVJ1NR" />
      </body>
    </html>
  );
}
