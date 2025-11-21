import { useState, useMemo } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import Header from "@/components/Header";
import FilterBar from "@/components/FilterBar";
import WishlistItemCard from "@/components/WishlistItemCard";
import AddEditItemDialog from "@/components/AddEditItemDialog";
import EmptyState from "@/components/EmptyState";
import { useToast } from "@/hooks/use-toast";
import type { WishlistItem, InsertWishlistItem } from "@shared/schema";

export default function Home() {
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<WishlistItem | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch all wishlist items
  const { data: items = [], isLoading } = useQuery<WishlistItem[]>({
    queryKey: ["/api/wishlist-items"],
  });

  // Create item mutation
  const createMutation = useMutation({
    mutationFn: async (item: InsertWishlistItem) => {
      const res = await apiRequest("POST", "/api/wishlist-items", item);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/wishlist-items"] });
      toast({
        title: "Success",
        description: "Item added to wishlist",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add item",
        variant: "destructive",
      });
    },
  });

  // Update item mutation
  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertWishlistItem> }) => {
      const res = await apiRequest("PATCH", `/api/wishlist-items/${id}`, data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/wishlist-items"] });
      toast({
        title: "Success",
        description: "Item updated",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update item",
        variant: "destructive",
      });
    },
  });

  // Delete item mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/wishlist-items/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/wishlist-items"] });
      toast({
        title: "Success",
        description: "Item deleted",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete item",
        variant: "destructive",
      });
    },
  });

  const categories = useMemo(() => {
    const uniqueCategories = new Set(
      items.map((item) => item.category).filter((cat): cat is string => !!cat)
    );
    return Array.from(uniqueCategories).sort();
  }, [items]);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesCategory =
        selectedCategory === null || item.category === selectedCategory;
      const matchesSearch =
        searchQuery === "" ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [items, selectedCategory, searchQuery]);

  const handleAddItem = () => {
    setEditingItem(null);
    setDialogOpen(true);
  };

  const handleEditItem = (item: WishlistItem) => {
    setEditingItem(item);
    setDialogOpen(true);
  };

  const handleDeleteItem = (id: string) => {
    deleteMutation.mutate(id);
  };

  const handleTogglePurchased = (id: string) => {
    const item = items.find((i) => i.id === id);
    if (item) {
      updateMutation.mutate({
        id,
        data: { isPurchased: !item.isPurchased },
      });
    }
  };

  const handleSaveItem = (itemData: InsertWishlistItem) => {
    if (editingItem) {
      updateMutation.mutate({
        id: editingItem.id,
        data: itemData,
      });
    } else {
      createMutation.mutate(itemData);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header onAddItem={handleAddItem} />
        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center py-24">
            <p className="text-muted-foreground">Loading...</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header onAddItem={handleAddItem} />

      <FilterBar
        categories={categories}
        selectedCategory={selectedCategory}
        onCategorySelect={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="max-w-7xl mx-auto px-6 py-8">
        {filteredItems.length === 0 ? (
          <EmptyState onAddItem={handleAddItem} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <WishlistItemCard
                key={item.id}
                item={item}
                onEdit={handleEditItem}
                onDelete={handleDeleteItem}
                onTogglePurchased={handleTogglePurchased}
              />
            ))}
          </div>
        )}
      </main>

      <AddEditItemDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        item={editingItem}
        onSave={handleSaveItem}
      />
    </div>
  );
}
