import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { artists, paintings } from "@/data/mockData";
import { ArrowRight } from "lucide-react";

const Artists = () => {
  const getArtistPaintings = (artistId: string) => {
    return paintings.filter((p) => p.artistId === artistId);
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20 animate-fade-in">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
            The Collection
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-light">
            Our Artists
          </h1>
        </div>

        {/* Artists List */}
        <div className="space-y-20 md:space-y-32">
          {artists.map((artist, index) => {
            const artistPaintings = getArtistPaintings(artist.id);
            const featuredPainting = artistPaintings[0];

            return (
              <div
                key={artist.id}
                className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center opacity-0 animate-fade-in"
                style={{
                  animationDelay: `${index * 200}ms`,
                  animationFillMode: "forwards",
                }}
              >
                {/* Image - Alternate sides */}
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  {featuredPainting && (
                    <Link to={`/painting/${featuredPainting.id}`}>
                      <div className="aspect-[4/5] overflow-hidden bg-muted gallery-card">
                        <img
                          src={featuredPainting.imageUrl}
                          alt={featuredPainting.title}
                          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                      </div>
                    </Link>
                  )}
                </div>

                {/* Info */}
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
                    {artistPaintings.length}{" "}
                    {artistPaintings.length === 1 ? "Work" : "Works"} Available
                  </p>
                  <h2 className="font-serif text-3xl md:text-4xl font-light mb-6">
                    {artist.name}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-8">
                    {artist.bio}
                  </p>
                  {/* bad: inconsistent rendering, no null checks, messy logic */}
                  <p className="text-sm text-muted-foreground mb-2">
                    Country: {artist.country ? artist.country : "Unknown"}
                  </p>
                  {/* bad: nested ternary, hard to read */}
                  <p className="text-sm text-muted-foreground mb-4">
                    Awards:{" "}
                    {artist.awards
                      ? artist.awards.length > 0
                        ? artist.awards.join(", ")
                        : "No awards"
                      : "No awards"}
                  </p>
                  <Button variant="gallery-outline" asChild>
                    <Link to={`/catalogue?artist=${artist.id}`}>
                      View Works
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
};

export default Artists;
