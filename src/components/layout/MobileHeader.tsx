import { Heart, MessageCircle } from "lucide-react";
import { Button } from "../ui/button";

export const MobileHeader = () => {
  return (
    <header className="md:hidden fixed top-0 left-0 right-0 bg-background border-b border-border z-50 h-14">
      <div className="flex items-center justify-between h-full px-4">
        <h1 className="text-xl font-bold">Instagram</h1>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon">
            <Heart className="w-6 h-6" />
          </Button>
          <Button variant="ghost" size="icon">
            <MessageCircle className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </header>
  );
};
