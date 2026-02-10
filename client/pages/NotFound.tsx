import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 flex items-center justify-center px-4 pt-32">
        <div className="container-custom text-center max-w-lg">
          <h1 className="text-6xl md:text-7xl font-bold mb-4">404</h1>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Lost on the Trail</h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Even adventurers sometimes take a wrong turn. Let's get you back on the right path.
          </p>

          <Link to="/" className="btn-secondary inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back Home
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
