import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface HeaderProps {
  onAddItem: () => void;
}

export default function Header({ onAddItem }: HeaderProps) {
  return (
    <header className="border-b bg-background sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <h1 className="text-2xl font-bold" data-testid="text-app-title">
          My Wishlist
        </h1>

        <Button onClick={onAddItem} data-testid="button-add-item">
          <Plus className="h-5 w-5 mr-2" />
          Add Item
        </Button>
      </div>
    </header>
  );
}
