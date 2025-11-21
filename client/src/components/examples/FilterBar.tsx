import { useState } from "react";
import FilterBar from "../FilterBar";

export default function FilterBarExample() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["Electronics", "Books", "Clothing", "Home"];

  return (
    <FilterBar
      categories={categories}
      selectedCategory={selectedCategory}
      onCategorySelect={setSelectedCategory}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
    />
  );
}
