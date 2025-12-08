import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import EnergyScaleBar from "./EnergyScaleBar";
import { MadeWithDyad } from "./made-with-dyad";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="bg-[#1a1a1a]">
      <EnergyScaleBar />
      <Header />
      <main>{children}</main>
      <Footer />
      <MadeWithDyad />
    </div>
  );
};

export default Layout;