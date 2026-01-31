import { Montserrat, Cinzel_Decorative } from "next/font/google";
import "./globals.css";

// 1. Configure the Fonts
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["300", "400", "500", "700"]
});

const cinzel = Cinzel_Decorative({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["400", "700", "900"]
});

export const metadata = {
  title: "DHAROHAR | Heritage of India",
  description: "A digital preservation of Indian heritage.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} ${cinzel.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}