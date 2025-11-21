import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type { WishlistItem, InsertWishlistItem } from "@shared/schema";

interface AddEditItemDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item?: WishlistItem | null;
  onSave: (item: InsertWishlistItem) => void;
}

export default function AddEditItemDialog({
  open,
  onOpenChange,
  item,
  onSave,
}: AddEditItemDialogProps) {
  const [formData, setFormData] = useState<InsertWishlistItem>({
    name: item?.name || "",
    description: item?.description || null,
    price: item?.price || null,
    url: item?.url || null,
    category: item?.category || null,
    isPurchased: item?.isPurchased || false,
    isPriority: item?.isPriority || false,
    imageUrl: item?.imageUrl || null,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg" data-testid="dialog-add-edit-item">
        <DialogHeader>
          <DialogTitle data-testid="text-dialog-title">
            {item ? "Edit Item" : "Add New Item"}
          </DialogTitle>
          <DialogDescription>
            {item
              ? "Update the details of your wishlist item."
              : "Add a new item to your wishlist."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name">Item Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
              placeholder="e.g., Wireless Headphones"
              data-testid="input-name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description || ""}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value || null })
              }
              placeholder="Add details about this item..."
              className="min-h-32 resize-none"
              data-testid="input-description"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price">Price</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                value={formData.price || ""}
                onChange={(e) =>
                  setFormData({ ...formData, price: e.target.value || null })
                }
                placeholder="0.00"
                data-testid="input-price"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Input
                id="category"
                value={formData.category || ""}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value || null })
                }
                placeholder="e.g., Electronics"
                data-testid="input-category"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="url">Product URL</Label>
            <Input
              id="url"
              type="url"
              value={formData.url || ""}
              onChange={(e) =>
                setFormData({ ...formData, url: e.target.value || null })
              }
              placeholder="https://..."
              data-testid="input-url"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="imageUrl">Image URL</Label>
            <Input
              id="imageUrl"
              type="url"
              value={formData.imageUrl || ""}
              onChange={(e) =>
                setFormData({ ...formData, imageUrl: e.target.value || null })
              }
              placeholder="https://..."
              data-testid="input-image-url"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Switch
                id="isPriority"
                checked={formData.isPriority}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, isPriority: checked })
                }
                data-testid="switch-priority"
              />
              <Label htmlFor="isPriority" className="cursor-pointer">
                Mark as Priority
              </Label>
            </div>

            <div className="flex items-center gap-2">
              <Switch
                id="isPurchased"
                checked={formData.isPurchased}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, isPurchased: checked })
                }
                data-testid="switch-purchased"
              />
              <Label htmlFor="isPurchased" className="cursor-pointer">
                Mark as Purchased
              </Label>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              data-testid="button-cancel"
            >
              Cancel
            </Button>
            <Button type="submit" data-testid="button-save">
              {item ? "Save Changes" : "Add Item"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
