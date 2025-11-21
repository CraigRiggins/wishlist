import { useState, useMemo } from "react";
import Header from "@/components/Header";
import FilterBar from "@/components/FilterBar";
import WishlistItemCard from "@/components/WishlistItemCard";
import AddEditItemDialog from "@/components/AddEditItemDialog";
import EmptyState from "@/components/EmptyState";
import type { WishlistItem, InsertWishlistItem } from "@shared/schema";

export default function Home() {
  const [items, setItems] = useState<WishlistItem[]>([
    {
      id: "1",
      name: "Mechanical Keyboard",
      description: "RGB backlit mechanical keyboard with cherry MX switches",
      price: "149.99",
      url: "https://example.com/keyboard",
      category: "Electronics",
      isPurchased: false,
      isPriority: true,
      imageUrl: null,
    },
    {
      id: "2",
      name: "The Design of Everyday Things",
      description: "Classic book on design principles and user experience",
      price: "24.99",
      url: "https://example.com/book",
      category: "Books",
      isPurchased: true,
      isPriority: false,
      imageUrl: null,
    },
    {
      id: "3",
      name: "Running Shoes",
      description: "Lightweight running shoes with excellent cushioning",
      price: "120.00",
      url: null,
      category: "Clothing",
      isPurchased: false,
      isPriority: false,
      imageUrl: null,
    },
    {
      id: "4",
      name: "Standing Desk",
      description: "Electric height-adjustable standing desk",
      price: "599.99",
      url: "https://example.com/desk",
      category: "Home",
      isPurchased: false,
      isPriority: true,
      imageUrl: null,
    },
    {
      id: "5",
      name: "Wireless Mouse",
      description: "Ergonomic wireless mouse with programmable buttons",
      price: "79.99",
      url: "https://example.com/mouse",
      category: "Electronics",
      isPurchased: false,
      isPriority: false,
      imageUrl: null,
    },
  ]);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<WishlistItem | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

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
    setItems(items.filter((item) => item.id !== id));
  };

  const handleTogglePurchased = (id: string) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, isPurchased: !item.isPurchased } : item
      )
    );
  };

  const handleSaveItem = (itemData: InsertWishlistItem) => {
    if (editingItem) {
      setItems(
        items.map((item) =>
          item.id === editingItem.id ? { ...item, ...itemData } : item
        )
      );
    } else {
      const newItem: WishlistItem = {
        id: String(Date.now()),
        name: itemData.name,
        description: itemData.description ?? null,
        price: itemData.price ?? null,
        url: itemData.url ?? null,
        category: itemData.category ?? null,
        isPurchased: itemData.isPurchased ?? false,
        isPriority: itemData.isPriority ?? false,
        imageUrl: itemData.imageUrl ?? null,
      };
      setItems([...items, newItem]);
    }
  };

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
