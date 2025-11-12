import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

const CourseSlider = () => {
  const courses = [
    { title: "WEB DESIGNING", branch: "South Ex.", date: "23-08-2025" },
    { title: "AWS", branch: "South Ex.", date: "23-08-2025" },
    { title: "Digital Marketing Professional", branch: "South Ex.", date: "23-08-2025" },
    { title: "Cloud Computing", branch: "Ghaziabad", date: "23-08-2025" },
    { title: "Cyber Security", branch: "Pitampura", date: "23-08-2025" },
    { title: "Android Development", branch: "NOIDA", date: "23-08-2025" },
  ];

  const settings = {
    
    infinite: true,
    speed: 500,
    slidesToShow: 4,  // how many to show in one row
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1000,
  };

  return (<>

  <div className="page4">
    <h1 style={{textDecoration: "underline 2px orange " }}>Upcoming Batches (Select a Branch)</h1>
  <div className="Aibox" style={{height:"20px", width:"200px", borderRadius:"10px", border:"1px solid blue", padding:"10px"}}>  AI</div>
    <Slider {...settings}>
      {courses.map((course, i) => (
        <div key={i} className="card">
          <div className="cards">
          <h3>{course.title}</h3>
          <p><b>Branch:</b> {course.branch}</p>
          <p><b>Starting Date:</b> {course.date}</p>
          <button>Request A Call Back</button>
        </div>
        </div>
      ))}
    </Slider>
    </div>
    </>
  );
};

export default CourseSlider;

