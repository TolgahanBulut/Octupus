import Navbar from "./Navbar";

export default function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />
      {children}
    </div>
  );
}