import Navbar from "../components/layout/Navbar";
import SectionContainer from "../components/common/SectionContainer";
import GalleryGrid from "../components/common/GalleryGrid";

export default function FunnyMoments() {
  const images = [
    { src: "https://pagedone.io/asset/uploads/1688025668.png", alt: "Gallery image 1" },
    { src: "https://pagedone.io/asset/uploads/1688029344.png", alt: "Gallery image 2" },
    { src: "https://pagedone.io/asset/uploads/1688029370.png", alt: "Gallery image 3" },
    { src: "https://pagedone.io/asset/uploads/1688029384.png", alt: "Gallery image 4" },
    { src: "https://pagedone.io/asset/uploads/1688029394.png", alt: "Gallery image 5" },
    { src: "https://pagedone.io/asset/uploads/1688029408.png", alt: "Gallery image 6" },
    { src: "https://pagedone.io/asset/uploads/1688029424.jpg", alt: "Gallery image 7" },
    { src: "https://pagedone.io/asset/uploads/1688029434.png", alt: "Gallery image 8" },
    { src: "https://pagedone.io/asset/uploads/1688029447.jpg", alt: "Gallery image 9" },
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