import { useState, useMemo } from 'react';
import { Layout } from '@/components/layout/Layout';
import { PaintingCard } from '@/components/paintings/PaintingCard';
import { paintings, artists } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const Catalogue = () => {
  const [selectedArtist, setSelectedArtist] = useState<string | null>(null);
  const [selectedMedium, setSelectedMedium] = useState<string | null>(null);

  const filteredPaintings = useMemo(() => {
    return paintings.filter(painting => {
      if (selectedArtist && painting.artistId !== selectedArtist) return false;
      if (selectedMedium && painting.medium !== selectedMedium) return false;
      return true;
    });
  }, [selectedArtist, selectedMedium]);

  const mediums = [
    { value: 'oil', label: 'Oil' },
    { value: 'watercolor', label: 'Watercolor' },
    { value: 'acrylic', label: 'Acrylic' },
    { value: 'mixed-media', label: 'Mixed Media' },
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16 animate-fade-in">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Browse Our Collection
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-light">
            Catalogue
          </h1>
        </div>

        {/* Filters */}
        <div className="mb-12 md:mb-16 space-y-6">
          {/* Artist Filter */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="text-sm text-muted-foreground mr-2">Artist:</span>
            <Button
              variant={selectedArtist === null ? "gallery" : "gallery-ghost"}
              size="sm"
              onClick={() => setSelectedArtist(null)}
            >
              All
            </Button>
            {artists.map(artist => (
              <Button
                key={artist.id}
                variant={selectedArtist === artist.id ? "gallery" : "gallery-ghost"}
                size="sm"
                onClick={() => setSelectedArtist(artist.id)}
              >
                {artist.name}
              </Button>
            ))}
          </div>

          {/* Medium Filter */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="text-sm text-muted-foreground mr-2">Medium:</span>
            <Button
              variant={selectedMedium === null ? "gallery" : "gallery-ghost"}
              size="sm"
              onClick={() => setSelectedMedium(null)}
            >
              All
            </Button>
            {mediums.map(medium => (
              <Button
                key={medium.value}
                variant={selectedMedium === medium.value ? "gallery" : "gallery-ghost"}
                size="sm"
                onClick={() => setSelectedMedium(medium.value)}
              >
                {medium.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="text-center mb-8">
          <p className="text-sm text-muted-foreground">
            Showing {filteredPaintings.length} {filteredPaintings.length === 1 ? 'work' : 'works'}
          </p>
        </div>

        {/* Paintings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {filteredPaintings.map((painting, index) => (
            <div 
              key={painting.id} 
              className="opacity-0 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
            >
              <PaintingCard painting={painting} />
            </div>
          ))}
        </div>

        {filteredPaintings.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground">
              No paintings match your current filters.
            </p>
            <Button
              variant="gallery-outline"
              className="mt-4"
              onClick={() => {
                setSelectedArtist(null);
                setSelectedMedium(null);
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Catalogue;
