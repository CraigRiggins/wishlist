import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, Check, Star, ExternalLink } from "lucide-react";
import type { WishlistItem } from "@shared/schema";

interface WishlistItemCardProps {
  item: WishlistItem;
  onEdit: (item: WishlistItem) => void;
  onDelete: (id: string) => void;
  onTogglePurchased: (id: string) => void;
}

export default function WishlistItemCard({
  item,
  onEdit,
  onDelete,
  onTogglePurchased,
}: WishlistItemCardProps) {
  return (
    <Card
      className={`hover-elevate transition-all duration-200 ${
        item.isPurchased ? "opacity-60" : ""
      }`}
      data-testid={`card-item-${item.id}`}
    >
      <CardContent className="p-6 space-y-4">
        {item.imageUrl && (
          <div className="aspect-square rounded-md overflow-hidden bg-muted">
            <img
              src={item.imageUrl}
              alt={item.name}
              className="w-full h-full object-cover"
              data-testid={`img-item-${item.id}`}
            />
          </div>
        )}

        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-lg font-medium" data-testid={`text-name-${item.id}`}>
              {item.name}
            </h3>
            {item.isPriority && (
              <Star className="h-5 w-5 fill-primary text-primary flex-shrink-0" data-testid={`icon-priority-${item.id}`} />
            )}
          </div>

          {item.description && (
            <p className="text-sm text-muted-foreground line-clamp-2" data-testid={`text-description-${item.id}`}>
              {item.description}
            </p>
          )}

          {item.price && (
            <p className="text-lg font-semibold font-mono" data-testid={`text-price-${item.id}`}>
              ${parseFloat(item.price).toFixed(2)}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2">
            {item.category && (
              <Badge variant="secondary" className="rounded-full" data-testid={`badge-category-${item.id}`}>
                {item.category}
              </Badge>
            )}
            {item.isPurchased && (
              <Badge variant="default" className="rounded-full gap-1" data-testid={`badge-purchased-${item.id}`}>
                <Check className="h-3 w-3" />
                Purchased
              </Badge>
            )}
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0 flex flex-wrap gap-2">
        {item.url && (
          <Button
            variant="outline"
            size="sm"
            asChild
            data-testid={`button-view-${item.id}`}
          >
            <a href={item.url} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4 mr-2" />
              View
            </a>
          </Button>
        )}
        <Button
          variant="outline"
          size="sm"
          onClick={() => onTogglePurchased(item.id)}
          data-testid={`button-toggle-purchased-${item.id}`}
        >
          <Check className="h-4 w-4 mr-2" />
          {item.isPurchased ? "Mark Unpurchased" : "Mark Purchased"}
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onEdit(item)}
          data-testid={`button-edit-${item.id}`}
        >
          <Pencil className="h-4 w-4 mr-2" />
          Edit
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onDelete(item.id)}
          data-testid={`button-delete-${item.id}`}
        >
          <Trash2 className="h-4 w-4 mr-2" />
          Delete
        </Button>
      </CardFooter>
    </Card>
  );
}
