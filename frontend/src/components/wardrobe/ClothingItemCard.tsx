import { Trash2, Edit2 } from 'lucide-react';
import { ClothingItem } from '@/types';
import { Button } from '@/components/common/Button';

interface ClothingItemCardProps {
  item: ClothingItem;
  onEdit: (item: ClothingItem) => void;
  onDelete: (id: string) => void;
}

export function ClothingItemCard({ item, onEdit, onDelete }: ClothingItemCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="aspect-square bg-gray-200 relative">
        {item.imageUrl ? (
          <img
            src={item.imageUrl}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No Image
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-1">{item.name}</h3>
        <div className="text-sm text-gray-600 space-y-1">
          <p>
            <span className="font-medium">Category:</span>{' '}
            <span className="capitalize">{item.category}</span>
          </p>
          <p>
            <span className="font-medium">Color:</span> {item.color}
          </p>
          <p>
            <span className="font-medium">Season:</span>{' '}
            <span className="capitalize">{item.season}</span>
          </p>
          <p>
            <span className="font-medium">Weather:</span>{' '}
            <span className="capitalize">{item.weatherSuitability}</span>
          </p>
          {item.brand && (
            <p>
              <span className="font-medium">Brand:</span> {item.brand}
            </p>
          )}
        </div>

        <div className="flex space-x-2 mt-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onEdit(item)}
            className="flex-1"
          >
            <Edit2 size={16} className="mr-1" />
            Edit
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={() => onDelete(item.id)}
            className="flex-1"
          >
            <Trash2 size={16} className="mr-1" />
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}
