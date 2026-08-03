import Navbar from "../components/layout/Navbar";
import DetailsHero from "../components/common/details/DetailsHero";
import DetailsHighlights from "../components/common/details/DetailsHighlights";
import DetailsFacts from "../components/common/details/DetailsFacts";
import DetailsList from "../components/common/details/DetailsList";
import DetailsGallery from "../components/common/details/DetailsGallery";

import image1 from "../assets/pokhara/photo4jpg.jpg";
import image2 from "../assets/pokhara/images (1).jpg";
import image3 from "../assets/pokhara/nepal-pokhara-phewa-tal-lake-wallpaper-preview.jpg";
import image4 from "../assets/pokhara/images (2).jpg";
import image5 from "../assets/pokhara/images (3).jpg";
import image6 from "../assets/pokhara/1.webp";

export default function GufaPokhariDetails() {
  const highlights = [
    "Cool hill weather with open ridge and lake views",
    "Quiet mornings, sunrise watching, and relaxed walks",
    "Best for short escapes away from crowded city routes",
    "Good fit for photo stops, nature breaks, and simple overnight plans",
  ];

  const travelFacts = [
    { label: "Best season", value: "October to April" },
    { label: "Top experience", value: "Sunrise and hilltop views" },
    { label: "Altitude", value: "Around 2,700 m" },
    { label: "Known for", value: "Peaceful mountain air and scenic walks" },
  ];

  const images = [
    { src: image1, alt: "Gufa Pokhari view 1" },
    { src: image2, alt: "Gufa Pokhari view 2" },
    { src: image3, alt: "Gufa Pokhari view 3" },
    { src: image4, alt: "Gufa Pokhari view 4" },
    { src: image5, alt: "Gufa Pokhari view 5" },
    { src: image6, alt: "Gufa Pokhari view 6" },
  ];

  return (
    <>
      <Navbar />
      <section className="theme-page">
        <div className="w-[90%] md:w-[88%] mx-auto pt-28 md:pt-36 pb-10">
          <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] items-start">
            <DetailsHero
              badge="Nepal travel guide"
              title="Gufa Pokhari Details"
              description="Gufa Pokhari is a calm hill destination in eastern Nepal, known for cool air, sunrise views, and quieter mountain travel. It works well for a simple nature escape or an overnight stop in the hills."
              image={image3}
              imageAlt="Scenic mountain lake view"
            >
              <h2 className="text-2xl font-semibold mt-2">Why Gufa Pokhari stands out</h2>
              <p className="theme-text-muted mt-3 leading-relaxed">
                The area is more peaceful than major tourist hubs and gives travelers a slower pace,
                open ridges, and soft morning light. It is a good destination if you want scenery without
                heavy crowds.
              </p>
              <DetailsHighlights items={highlights} />
            </DetailsHero>

            <div className="space-y-6">
              <DetailsFacts title="Quick facts" facts={travelFacts} />

              <DetailsList
                title="Recommended stops"
                items={[
                  "Sunrise points for early morning mountain views",
                  "Ridge walks for a short and quiet hike",
                  "Tea or snack stops along the route",
                  "Nearby viewpoints for a relaxed photo break",
                ]}
              />
            </div>
          </div>

          <div className="mt-10">
            <DetailsGallery
              title="Photo details"
              description="A small gallery of local travel visuals for the Gufa Pokhari trip plan."
              images={images}
            />
          </div>

          <div className="mt-10 theme-panel p-6 md:p-8 max-w-4xl">
            <h2 className="text-2xl font-semibold">Plan a visit</h2>
            <p className="theme-text-muted mt-3 leading-relaxed">
              For Gufa Pokhari, keep the route flexible, carry warm layers, and start early if you want clear
              mountain views. A simple overnight plan works best if you want sunrise light and a slower trip.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
