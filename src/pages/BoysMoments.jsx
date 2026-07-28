import Navbar from "../components/layout/Navbar";
import SectionContainer from "../components/common/SectionContainer";
import GalleryGrid from "../components/common/GalleryGrid";
import photo1 from "../assets/photo/IMG_0386.jpeg";
import photo2 from "../assets/photo/IMG_0840.jpeg";
import photo3 from "../assets/photo/IMG_0859.jpeg";
import photo4 from "../assets/photo/IMG_0865.jpeg";
import photo5 from "../assets/photo/IMG_1187.jpeg";
import photo6 from "../assets/photo/IMG_1208.jpeg";
import photo7 from "../assets/photo/IMG_1356.jpeg";
import photo8 from "../assets/photo/IMG_2126.jpeg";
import photo9 from "../assets/photo/group.jpg";

export default function BoysMoments() {
  const images = [
    { src: photo1, alt: "Gallery image 1" },
    { src: photo2, alt: "Gallery image 2" },
    { src: photo3, alt: "Gallery image 3" },
    { src: photo4, alt: "Gallery image 4" },
    { src: photo5, alt: "Gallery image 5" },
    { src: photo6, alt: "Gallery image 6" },
    { src: photo7, alt: "Gallery image 7" },
    { src: photo8, alt: "Gallery image 8" },
    { src: photo9, alt: "Gallery image 9" },
  ];

  return (
    <div className="theme-page">
    <Navbar />
    <SectionContainer>
      <GalleryGrid images={images} />
    </SectionContainer>
    </div>
  );
}