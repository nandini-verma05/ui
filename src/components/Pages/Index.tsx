import { DesktopSidebar } from "../layout/DesktopSidebar";
import { MobileNav } from "../layout/MobileNav";
import { MobileHeader } from "../layout/MobileHeader";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <DesktopSidebar />
      <MobileHeader />
      
      {/* Main Content */}
      <main className="md:ml-64 pt-14 md:pt-0 pb-14 md:pb-0">
        <div className="max-w-[630px] mx-auto px-0 md:px-4 py-0 md:py-8">
          {/* Feed content will go here */}
        </div>
      </main>

     
      <MobileNav />
    </div>
  );
};

export default Index;
