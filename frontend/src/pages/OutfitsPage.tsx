import { useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/common/Button';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import outfitService from '@/services/outfit.service';
import { Outfit } from '@/types';
import { Plus, Trash2 } from 'lucide-react';

export function OutfitsPage() {
  const [outfits, setOutfits] = useState<Outfit[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOutfits();
  }, []);

  const loadOutfits = async () => {
    try {
      const data = await outfitService.getAll();
      setOutfits(data);
    } catch (error) {
      console.error('Error loading outfits:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this outfit?')) {
      try {
        await outfitService.delete(id);
        setOutfits(outfits.filter((outfit) => outfit.id !== id));
      } catch (error) {
        console.error('Error deleting outfit:', error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Outfits</h1>
            <p className="text-gray-600 mt-1">Create and manage your outfit combinations</p>
          </div>
          <Button>
            <Plus size={18} className="mr-2" />
            Create Outfit
          </Button>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <LoadingSpinner size="lg" />
          </div>
        ) : outfits.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">No outfits created yet</p>
            <Button>Create Your First Outfit</Button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {outfits.map((outfit) => (
              <div key={outfit.id} className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold mb-2">{outfit.name}</h3>
                <div className="text-sm text-gray-600 space-y-1 mb-4">
                  <p>
                    <span className="font-medium">Occasion:</span>{' '}
                    <span className="capitalize">{outfit.occasion}</span>
                  </p>
                  <p>
                    <span className="font-medium">Season:</span>{' '}
                    <span className="capitalize">{outfit.season}</span>
                  </p>
                  <p>
                    <span className="font-medium">Items:</span> {outfit.items.length}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {outfit.items.slice(0, 4).map((item) => (
                    <div
                      key={item.id}
                      className="aspect-square bg-gray-200 rounded-lg overflow-hidden"
                    >
                      {item.clothingItem.imageUrl ? (
                        <img
                          src={item.clothingItem.imageUrl}
                          alt={item.clothingItem.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                          {item.clothingItem.name}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(outfit.id)}
                  className="w-full mt-4"
                >
                  <Trash2 size={16} className="mr-1" />
                  Delete
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
