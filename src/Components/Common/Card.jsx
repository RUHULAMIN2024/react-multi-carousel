const Card = ({ item, theme, activeSlideIdx, setActiveSlideIdx, idx }) => {
  const isVertical = theme === "theme2";
  const verticalStyle = {
    display: isVertical ? "flex" : "block",
    alignItems: "center",
    height: isVertical ? "300px" : "auto",
  };

  const setActiveSlide = (carouselIdx) => {
    setActiveSlideIdx(carouselIdx);
  };

  return (
    <div
      className="card"
      style={verticalStyle}
      onClick={() => setActiveSlide(idx)}
    >
      <div className="card-image">
        <img src={item.img} alt={item.title} />
      </div>
      <div className="card-content">
        <h3>{item.title}</h3>
        <p>{item.desc}</p>
      </div>
      <div className="overlay"></div>
    </div>
  );
};

export default Card;
