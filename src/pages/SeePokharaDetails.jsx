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

export default function SeePokharaDetails(){
    const highlights = [
        "Phewa Lake views with Himalayan backdrops",
        "Peaceful mornings, lakeside walks, and sunset boating",
        "Gateway to Sarangkot, Davis Falls, and World Peace Pagoda",
        "Ideal for short stays, family trips, and adventure planning",
    ];

    const travelFacts = [
        { label: "Best season", value: "September to May" },
        { label: "Top experience", value: "Boating on Phewa Lake" },
        { label: "Altitude", value: "About 822 m" },
        { label: "Known for", value: "Lakes, mountain views, and adventure" },
    ];

    const images = [
        { src: image1, alt: "Pokhara lake view" },
        { src: image2, alt: "Pokhara landscape" },
        { src: image3, alt: "Phewa Lake" },
        { src: image4, alt: "Pokhara mountains" },
        { src: image5, alt: "Pokhara scenery" },
        { src: image6, alt: "Pokhara overview" },
    ];

    return(
        <>
        <Navbar />
            <section className="theme-page">
                <div className="w-[90%] md:w-[88%] mx-auto pt-28 md:pt-36 pb-10">
                    <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] items-start">
                        <DetailsHero
                            badge="Nepal travel guide"
                            title="See Pokhara Details"
                            description="Pokhara is one of Nepal's most scenic destinations, known for calm lakes, wide mountain horizons, and easy access to adventure experiences. It is a good base for sightseeing, short escapes, and longer trekking plans."
                            image={image3}
                            imageAlt="Phewa Lake in Pokhara"
                        >
                            <h2 className="text-2xl font-semibold mt-2">Why Pokhara stands out</h2>
                            <p className="theme-text-muted mt-3 leading-relaxed">
                                The city combines a relaxed lakeside atmosphere with dramatic mountain scenery.
                                Travelers come for sunrise viewpoints, boat rides, food spots, and day trips to nearby
                                natural and cultural landmarks.
                            </p>
                            <DetailsHighlights items={highlights} />
                        </DetailsHero>

                        <div className="space-y-6">
                            <DetailsFacts title="Quick facts" facts={travelFacts} />

                            <DetailsList
                                title="Recommended stops"
                                items={[
                                    'Phewa Lake for boating and sunset views',
                                    'Sarangkot for sunrise and mountain panoramas',
                                    'Davis Falls and Gupteshwor Cave for a quick sightseeing loop',
                                    'World Peace Pagoda for a calm hilltop visit',
                                ]}
                            />
                        </div>
                    </div>

                    <div className="mt-10">
                        <DetailsGallery
                            title="Photo details"
                            description="A small gallery of Pokhara views from the local assets folder."
                            images={images}
                        />
                    </div>

                    <div className="mt-10 theme-panel p-6 md:p-8 max-w-4xl">
                        <h2 className="text-2xl font-semibold">Plan a visit</h2>
                        <p className="theme-text-muted mt-3 leading-relaxed">
                            If you are building a trip around Pokhara, start with a lakeside stay, keep one morning free
                            for a viewpoint, and leave the afternoon open for local food and slow exploration. That gives
                            the city enough room to feel relaxed instead of rushed.
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
}