import EmptyState from "../EmptyState";

export default function EmptyStateExample() {
  return (
    <div className="bg-background">
      <EmptyState onAddItem={() => console.log("Add item clicked")} />
    </div>
  );
}
