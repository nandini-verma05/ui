import { NavLink } from "../NavLink";
import { Home, Search, PlusSquare, Film, User } from "lucide-react";

const navItems = [
  { icon: Home, path: "/" },
  { icon: Search, path: "/search" },
  { icon: PlusSquare, path: "/create" },
  { icon: Film, path: "/reels" },
  { icon: User, path: "/profile" },
];

export const MobileNav = () => {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-background border-t border-border z-50">
      <div className="flex justify-around items-center h-14">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className="flex items-center justify-center w-full h-full text-foreground"
            activeClassName="font-bold"
          >
            <item.icon className="w-6 h-6" />
          </NavLink>
        ))}
      </div>
    </nav>
  );
};
