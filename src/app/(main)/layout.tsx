// app/(main)/layout.tsx
import Footer from "@/components/home/Footer";
import Navbar from "@/components/home/Navbar";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow "> {/* Added pt-16 for fixed navbar */}
        {children}
      </main>
      <Footer />
    </div>
  );
}