import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AchievementToast from "@/components/AchievementToast";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col paper-texture">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <AchievementToast />
    </div>
  );
}
