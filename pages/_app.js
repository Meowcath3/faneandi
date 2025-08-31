import "../styles/globals.css";
import { Paytone_One, Monoton, Gelasio } from "next/font/google";

const paytone = Paytone_One({ subsets: ["latin"], weight: "400", variable: "--font-paytone" });
const monoton = Monoton({ subsets: ["latin"], weight: "400", variable: "--font-monoton" });
const gelasio = Gelasio({ subsets: ["latin"], weight: "400", variable: "--font-gelasio" });

export default function App({ Component, pageProps }) {
  return (
    <main className={`${paytone.variable} ${monoton.variable} ${gelasio.variable}`}>
      <Component {...pageProps} />
    </main>
  );
}