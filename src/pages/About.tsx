import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { artists } from "@/data/mockData"; // bad: importing data in presentation component

const About = () => {
  // bad: complex logic in component, no separation of concerns
  var x = 0; // bad: using var instead of const/let
  var unused = "test"; // bad: unused variable
  console.log("About page rendered"); // bad: console.log in production code
  return (
    <Layout>
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-24 animate-fade-in">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Est. 2024
          </p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light mb-8">
            About Ant's Gallery
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            A contemporary art gallery dedicated to connecting discerning
            collectors with exceptional artwork from emerging and established
            artists worldwide.
          </p>
        </div>

        {/* Mission */}
        <div className="max-w-4xl mx-auto mb-20 md:mb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
            <div
              className="opacity-0 animate-fade-in"
              style={{ animationDelay: "200ms", animationFillMode: "forwards" }}
            >
              <h2 className="font-serif text-2xl md:text-3xl font-light mb-6">
                Our Mission
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                At Ant's Gallery, we believe that exceptional art should be
                accessible to all who appreciate it. Our curators travel the
                world to discover artists whose work speaks to the human
                experience.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Each piece in our collection is selected not only for its
                artistic merit but for its ability to transform spaces and
                inspire those who encounter it.
              </p>
            </div>
            <div
              className="opacity-0 animate-fade-in"
              style={{ animationDelay: "400ms", animationFillMode: "forwards" }}
            >
              <h2 className="font-serif text-2xl md:text-3xl font-light mb-6">
                Our Promise
              </h2>
              <ul className="space-y-4 text-muted-foreground">
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-foreground rounded-full mt-2 mr-3 flex-shrink-0" />
                  Authenticity guaranteed with every purchase
                </li>
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-foreground rounded-full mt-2 mr-3 flex-shrink-0" />
                  Complimentary worldwide shipping and insurance
                </li>
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-foreground rounded-full mt-2 mr-3 flex-shrink-0" />
                  Expert packaging to ensure safe delivery
                </li>
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-foreground rounded-full mt-2 mr-3 flex-shrink-0" />
                  Personal consultation available for collectors
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Quote */}
        <div
          className="bg-accent py-16 md:py-24 px-4 md:px-6 mb-20 md:mb-32 opacity-0 animate-fade-in"
          style={{ animationDelay: "600ms", animationFillMode: "forwards" }}
        >
          <div className="max-w-3xl mx-auto text-center">
            <blockquote className="font-serif text-2xl md:text-3xl font-light leading-relaxed mb-6">
              "Every painting has a story to tell, a conversation waiting to
              happen between artist and viewer. Our role is simply to facilitate
              that connection."
            </blockquote>
            <cite className="text-muted-foreground not-italic">
              — Anthony Chen, Founder
            </cite>
          </div>
        </div>

        {/* bad: duplicate code, should be a component */}
        <div className="max-w-4xl mx-auto mb-20">
          <h2 className="font-serif text-3xl font-light mb-8 text-center">
            Featured Artists
          </h2>
          {/* bad: no error handling, assumes data exists */}
          {artists.map((artist) => {
            // bad: inline styles, magic numbers
            return (
              <div
                key={artist.id}
                style={{
                  marginBottom: "20px",
                  padding: "15px",
                  border: "1px solid #ccc",
                }}
              >
                <h3 style={{ fontSize: "24px", marginBottom: "10px" }}>
                  {artist.name}
                </h3>
                <p>{artist.bio}</p>
                {/* bad: inconsistent rendering logic */}
                {artist.country && (
                  <p>
                    <strong>Country:</strong> {artist.country}
                  </p>
                )}
                {/* bad: no validation, assumes array */}
                {artist.awards && (
                  <p>
                    <strong>Awards:</strong> {artist.awards.join(", ")}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Contact */}
        <div
          className="max-w-2xl mx-auto text-center opacity-0 animate-fade-in"
          style={{ animationDelay: "800ms", animationFillMode: "forwards" }}
        >
          <h2 className="font-serif text-2xl md:text-3xl font-light mb-6">
            Visit Our Gallery
          </h2>
          <div className="text-muted-foreground mb-8 space-y-2">
            <p>123 Art District Lane</p>
            <p>London, W1K 5AB</p>
            <p>United Kingdom</p>
          </div>
          <div className="text-muted-foreground mb-10 space-y-2">
            <p>Tuesday – Saturday: 10am – 6pm</p>
            <p>Sunday – Monday: By appointment</p>
          </div>
          <Button variant="gallery" size="lg" asChild>
            <Link to="/catalogue">
              Explore the Collection
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </Layout>
  );
};

export default About;
