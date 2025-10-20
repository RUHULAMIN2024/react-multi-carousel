import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Card from "./Card";

const CustomLeftArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    aria-label="Previous"
    className="carousel-arrow left"
  >
    <ChevronLeft size={20} />
  </button>
);

const CustomRightArrow = ({ onClick }) => (
  <button onClick={onClick} aria-label="Next" className="carousel-arrow right">
    <ChevronRight size={20} />
  </button>
);

const Slider = ({
  attributes,
  isPremium = false,
  isEditor = true,
  activeSlideIdx,
  setActiveSlideIdx,
}) => {
  const {
    carouselItems = [],
    responsive = {},
    carouselSettings = {},
    theme,
  } = attributes || {};

  const isPremiumTheme = theme !== "theme1";
  const isShowPremiumOverlay = !isPremium && isPremiumTheme && !isEditor;
  console.log(isShowPremiumOverlay);
  return (
    <div
      className={`react-multi-carousel-container ${
        isShowPremiumOverlay ? "hasPremiumPadding" : ""
      }`}
    >
      <h2 className="carousel-title">React Multi Carousel</h2>

      {/* {isShowPremiumOverlay && (
        <div className="rarmc-premium-overlay">
          <div className="rarmc-premium-overlay-content">
            <p>This theme is available in the Pro version.</p>
            <a
              href="/wp-admin/tools.php?page=demo_page#/pricing"
              className="rarmc-upgrade-btn"
            >
              Upgrade to Pro
            </a>
          </div>
        </div>
      )} */}

      <div className="carousel-wrapper">
        <Carousel
          responsive={responsive}
          infinite={carouselSettings?.infinite}
          autoPlay={carouselSettings?.autoPlay}
          autoPlaySpeed={carouselSettings?.autoPlaySpeed}
          keyBoardControl={carouselSettings?.keyBoardControl}
          showDots={carouselSettings?.showDots}
          arrows={carouselSettings?.showArrows}
          customLeftArrow={<CustomLeftArrow />}
          customRightArrow={<CustomRightArrow />}
          containerClass="carousel-container"
          itemClass="carousel-item"
          dotListClass="custom-dot-list"
        >
          {carouselItems?.map((item, index) => (
            <Card
              key={index}
              item={item}
              theme={theme}
              activeSlideIdx={activeSlideIdx}
              setActiveSlideIdx={setActiveSlideIdx}
              idx={index}
            />
          ))}
        </Carousel>
      </div>
    </div>
  );
};

export default Slider;
