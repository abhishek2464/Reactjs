
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import PageOne1 from "./PageOne1";
import PageOne2 from "./PageOne2";
import PageOne3 from "./PageOne3";
import PageOne4 from "./PageOne4";

const PageOne = () => {
  const courses = [
    PageOne1,
    PageOne2,
    PageOne3,
    PageOne4
  ];

const settings = {

  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  arrows: true
};


  return (<>

<Slider {...settings}>
  {courses.map((CourseComp, i) => (
    <div key={i} className="mainPageOne">
      <CourseComp />   {/* render component */}
    </div>
  ))}
</Slider>

    </>
  );
};

export default PageOne;