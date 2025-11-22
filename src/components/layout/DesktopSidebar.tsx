import { NavLink } from "../NavLink";
import { Home, Search, Compass, Film, MessageCircle, Heart, PlusSquare, User, Menu } from "lucide-react";
import { Button } from "../ui/button";

const navItems = [
  { icon: Home, label: "Home", path: "/" },
  { icon: Search, label: "Search", path: "/search" },
  { icon: Compass, label: "Explore", path: "/explore" },
  { icon: Film, label: "Reels", path: "/reels" },
  { icon: MessageCircle, label: "Messages", path: "/messages" },
  { icon: Heart, label: "Notifications", path: "/notifications" },
  { icon: PlusSquare, label: "Create", path: "/create" },
  { icon: User, label: "Profile", path: "/profile" },
];

export const DesktopSidebar = () => {
  return (
    <aside className="hidden md:flex fixed left-0 top-0 h-screen w-64 border-r border-border bg-background flex-col p-4 z-50">
      <div className="mb-8 mt-4 px-3">
        <h1 className="text-2xl font-bold">Instagram</h1>
      </div>
      
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className="flex items-center gap-4 px-3 py-3 rounded-lg text-foreground hover:bg-[hsl(var(--hover-bg))] transition-colors"
            activeClassName="font-semibold"
          >
            <item.icon className="w-6 h-6" />
            <span className="text-base">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <Button variant="ghost" className="w-full justify-start gap-4 px-3 py-3 mt-auto">
        <Menu className="w-6 h-6" />
        <span className="text-base">More</span>
      </Button>
    </aside>
  );
};
