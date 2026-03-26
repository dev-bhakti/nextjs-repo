import { Inter } from "next/font/google";
import "./globals.css";
import StoreProvider from "../redux/StoreProvider";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { I18nProvider } from "../i18n/I18nProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata = {
  title: "Rentify - Rental Property Marketplace",
  description: "Find and list rental properties with Rentify. Browse apartments, houses, condos and more.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased min-h-screen flex flex-col`}>
        <StoreProvider>
          <I18nProvider>
            <Header />
            <main className="flex-grow container mx-auto px-4 py-8">
              {children}
            </main>
            <Footer />
          </I18nProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
