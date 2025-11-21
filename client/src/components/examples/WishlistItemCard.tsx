import WishlistItemCard from "../WishlistItemCard";

export default function WishlistItemCardExample() {
  const mockItem = {
    id: "1",
    name: "Wireless Headphones",
    description: "Premium noise-cancelling headphones with 30-hour battery life",
    price: "299.99",
    url: "https://example.com",
    category: "Electronics",
    isPurchased: false,
    isPriority: true,
    imageUrl: null,
  };

  return (
    <div className="p-6 max-w-sm">
      <WishlistItemCard
        item={mockItem}
        onEdit={(item) => console.log("Edit", item)}
        onDelete={(id) => console.log("Delete", id)}
        onTogglePurchased={(id) => console.log("Toggle purchased", id)}
      />
    </div>
  );
}
