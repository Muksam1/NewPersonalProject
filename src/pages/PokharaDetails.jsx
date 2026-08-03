import Navbar from "../components/layout/Navbar";
import GalleryGrid from "../components/common/GalleryGrid";

import image1 from "../assets/pokhara/photo4jpg.jpg";
import image2 from "../assets/pokhara/images (1).jpg";
import image3 from "../assets/pokhara/nepal-pokhara-phewa-tal-lake-wallpaper-preview.jpg";
import image4 from "../assets/pokhara/images (2).jpg";
import image5 from "../assets/pokhara/images (3).jpg";
import image6 from "../assets/pokhara/1.webp";
import image7 from "../assets/pokhara/istockphoto-532348030-612x612.jpg";
import image8 from "../assets/pokhara/images.jpg";
import image9 from "../assets/pokhara/d79c048fa186ab55a451913361139578d1ef11b9af49518a954cd9d1300f9794.avif";
import image10 from "../assets/pokhara/images (4).jpg";
import image11 from "../assets/pokhara/images (5).jpg";
import image12 from "../assets/pokhara/images (6).jpg";


export default function PokharaDetails(){
    const images = [
        { src: image1, alt: "Pokhara image 1" },
        { src: image2, alt: "Pokhara image 2" },
        { src: image3, alt: "Pokhara image 3" },
        { src: image4, alt: "Pokhara image 4" },
        { src: image5, alt: "Pokhara image 5" },
        { src: image6, alt: "Pokhara image 6" },
        { src: image7, alt: "Pokhara image 7" },
        { src: image8, alt: "Pokhara image 8" },
        { src: image9, alt: "Pokhara image 9" },
        { src: image10, alt: "Pokhara image 10" },
        { src: image11, alt: "Pokhara image 11" },
        { src: image12, alt: "Pokhara image 12" },
    ];

    return(
        <>
        <Navbar></Navbar>
        <section className="theme-page">
            <div className="w-[90%] md:w-[88%] mx-auto pt-28 md:pt-36 pb-10">
                <h1 className="text-3xl md:text-5xl font-bold">Pokhara Details</h1>
                <p className="theme-text-muted mt-3 max-w-2xl">
                    A local gallery built from the images stored in src/assets/pokhara.
                </p>
                <GalleryGrid images={images} />
            </div>
        </section>
        </>
    );
}