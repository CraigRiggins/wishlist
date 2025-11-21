import { Button } from "@/components/ui/button";
import { Plus, Package } from "lucide-react";

interface EmptyStateProps {
  onAddItem: () => void;
}

export default function EmptyState({ onAddItem }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-24 px-6 text-center">
      <div className="bg-muted rounded-full p-6 mb-6">
        <Package className="h-12 w-12 text-muted-foreground" />
      </div>
      <h2 className="text-2xl font-semibold mb-2" data-testid="text-empty-title">
        Your wishlist is empty
      </h2>
      <p className="text-muted-foreground mb-6 max-w-sm" data-testid="text-empty-description">
        Start adding items you want to keep track of. Never forget what you're saving up for!
      </p>
      <Button onClick={onAddItem} data-testid="button-add-first-item">
        <Plus className="h-5 w-5 mr-2" />
        Add Your First Item
      </Button>
    </div>
  );
}
