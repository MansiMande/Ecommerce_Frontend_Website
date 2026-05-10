import AliceCarousel from "react-alice-carousel";
import HomeSectionCard from "../HomeSectionCard/HomeSectionCard";
import Button from "@mui/material/Button";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import { useState, useRef } from "react";
import "react-alice-carousel/lib/alice-carousel.css";

const HomeSectionCarosel = ({ data, sectionName }) => {

  const carouselRef = useRef(null);

  // current slide index
  const [activeIndex, setActiveIndex] = useState(0);

  // how many items visible currently
  const [itemsInSlide, setItemsInSlide] = useState(4);

  const responsive = {
    0: { items: 1 },
    720: { items: 3 },
    1024: { items: 4 },
  };

  const slideNext = () => {
    carouselRef.current?.slideNext();
  };

  const slidePrev = () => {
    carouselRef.current?.slidePrev();
  };

  const handleSlideChanged = (e) => {
    setActiveIndex(e.item);
    setItemsInSlide(e.itemsInSlide);
  };

  const items = data
    .slice(1, 10)
    .map((item, index) => (
      <HomeSectionCard key={index} product={item} />
    ));

  return (
    // ❌ border removed here
    <div className="px-4 lg:px-8">
      <h2 className="text-2xl font-extrabold text-gray-800 py-5">
        {sectionName}
      </h2>

      {/* ❌ border removed here */}
      <div className="relative px-5">

        <AliceCarousel
          ref={carouselRef}
          mouseTracking
          items={items}
          responsive={responsive}
          disableButtonsControls
          disableDotsControls
          onSlideChanged={handleSlideChanged}
        />

        {/* RIGHT ARROW */}
        {activeIndex < items.length - itemsInSlide && (
          <Button
            onClick={slideNext}
            sx={{
              position: "absolute",
              top: "50%",
              right: "-20px",
              transform: "translateY(-50%)",
              minWidth: "40px",
              borderRadius: "50%",
              backgroundColor: "white",
              zIndex: 50,
              "&:hover": { backgroundColor: "#f3f4f6" },
            }}
          >
            <KeyboardArrowLeftIcon sx={{ transform: "rotate(180deg)" }} />
          </Button>
        )}

        {/* LEFT ARROW */}
        {activeIndex > 0 && (
          <Button
            onClick={slidePrev}
            sx={{
              position: "absolute",
              top: "50%",
              left: "-20px",
              transform: "translateY(-50%)",
              minWidth: "40px",
              borderRadius: "50%",
              backgroundColor: "white",
              zIndex: 50,
              "&:hover": { backgroundColor: "#f3f4f6" },
            }}
          >
            <KeyboardArrowLeftIcon />
          </Button>
        )}

      </div>
    </div>
  );
};

export default HomeSectionCarosel;