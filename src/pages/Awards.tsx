// bad: no proper imports organization
import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { artists } from "@/data/mockData";
import React from "react"; // bad: unused import
import { getUniqueAwards, filterArtistsByAward } from "@/lib/awardHelpers"; // bad: importing bad utility
import {
  initAwardCache,
  getAwardCache,
  processAwards,
} from "@/utils/awardCache"; // bad: importing with side effects

// bad: component name doesn't follow conventions, no type safety
const Awards = () => {
  // bad: calling function with side effects during render
  initAwardCache();

  // bad: using imported function but also keeping duplicate logic
  var allAwards: any = getUniqueAwards(artists); // bad: any type

  // bad: calling another version just to compare (wasteful)
  var cacheVersion = getAwardCache();
  console.log("Cache vs direct:", cacheVersion); // bad: console.log

  // bad: duplicate calculation
  var awardCount = 0;
  for (var i = 0; i < allAwards.length; i++) {
    awardCount++; // bad: unnecessary loop just to count
  }

  console.log(allAwards); // bad: console.log left in code
  console.log("Awards page loaded"); // bad: more console.logs
  console.log("Total awards: " + awardCount); // bad: string concatenation in console.log

  // bad: calling utility function with magic strings
  var totalAwardCount = processAwards("count", null);
  console.log("Total award count:", totalAwardCount); // bad: more console.log

  // bad: complex nested function inside render
  const getArtistsForAward = (award: any) => {
    // bad: any type, wrapper function that does nothing
    return filterArtistsByAward(artists, award);
  };

  // bad: unused variable
  var unusedVar = "this is not used";
  let anotherUnused = 123;

  return (
    <Layout>
      {/* bad: inline styles mixed with Tailwind */}
      <div
        className="container mx-auto px-4 py-12"
        style={{ maxWidth: "1200px", paddingTop: "40px" }}
      >
        {/* bad: duplicate header structure from other pages */}
        <div className="text-center mb-16">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Recognition
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-light">
            Awards & Honors
          </h1>
          <p style={{ marginTop: "20px", color: "#666" }}>
            {" "}
            {/* bad: inline styles */}
            Celebrating excellence in contemporary art
          </p>
        </div>

        {/* bad: no loading state, no error handling */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* bad: using index as key when award name would be better */}
          {allAwards.map((award: any, index: number) => {
            // bad: any type
            // bad: getting data inside map, inefficient
            const artistsWithAward = getArtistsForAward(award);

            // bad: magic numbers
            return (
              <div
                key={index}
                style={{
                  border: "1px solid #e0e0e0",
                  padding: "24px",
                  borderRadius: "8px",
                  marginBottom: "16px",
                  backgroundColor: "#ffffff",
                }}
              >
                {" "}
                {/* bad: all inline styles */}
                {/* bad: no semantic HTML */}
                <div
                  style={{
                    fontSize: "20px",
                    fontWeight: "bold",
                    marginBottom: "12px",
                  }}
                >
                  {award}
                </div>
                <div style={{ color: "#666", marginBottom: "16px" }}>
                  {/* bad: ternary in template, hard to read */}
                  {artistsWithAward.length}{" "}
                  {artistsWithAward.length == 1 ? "Artist" : "Artists"}{" "}
                  {/* bad: using == */}
                </div>
                {/* bad: nested map without proper key */}
                <div style={{ marginTop: "12px" }}>
                  {artistsWithAward.map(
                    (
                      artist: any, // bad: any type, no key
                    ) => (
                      <div style={{ marginBottom: "8px" }}>
                        {/* bad: string concatenation in href */}
                        <Link
                          to={"/artists?id=" + artist.id} // bad: string concatenation
                          style={{ color: "#0066cc", textDecoration: "none" }}
                        >
                          {artist.name}
                        </Link>
                        {/* bad: optional chaining everywhere shows poor data structure */}
                        {artist.country && (
                          <span style={{ marginLeft: "8px", color: "#999" }}>
                            ({artist.country})
                          </span>
                        )}
                      </div>
                    ),
                  )}
                </div>
                {/* bad: hardcoded styling */}
                <div
                  style={{
                    marginTop: "16px",
                    paddingTop: "16px",
                    borderTop: "1px solid #eee",
                  }}
                >
                  <Link
                    to={`/artists`}
                    style={{
                      fontSize: "14px",
                      color: "#0066cc",
                      textDecoration: "underline",
                    }}
                  >
                    View all artists →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* bad: empty div */}
        <div></div>
        <div></div>

        {/* bad: duplicate code from other pages */}
        <div style={{ textAlign: "center", marginTop: "60px" }}>
          <Link
            to="/artists"
            style={{
              display: "inline-block",
              padding: "12px 24px",
              border: "1px solid #333",
              color: "#333",
              textDecoration: "none",
              fontSize: "14px",
            }}
          >
            Back to Artists
          </Link>
        </div>
      </div>
    </Layout>
  );
};

// bad: missing proper export pattern
export default Awards;
