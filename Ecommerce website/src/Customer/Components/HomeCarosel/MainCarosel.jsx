import { MainCaroselData } from "./MainCaroselData";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";

const MainCarosel = () => {

  const items = MainCaroselData.map((item, index) => (
    <div
      key={index}
      className="w-full h-[80vh] relative overflow-hidden"
    >
      {/* Blurred Background (fills empty space) */}
      <img
        src={item.image}
        alt=""
        className="absolute w-full h-full object-cover blur-lg scale-110"
      />

      {/* Main Clear Image */}
      <img
        src={item.image}
        alt="banner"
        role="presentation"
        className="
          relative
          mx-auto
          h-full
          object-contain
          cursor-pointer
        "
      />
    </div>
  ));

  return (
    <div className="w-full">
      <AliceCarousel
        mouseTracking
        items={items}
        infinite
        autoPlay
        autoPlayInterval={3000}
        animationDuration={800}
        disableButtonsControls
      />
    </div>
  );
};

export default MainCarosel;