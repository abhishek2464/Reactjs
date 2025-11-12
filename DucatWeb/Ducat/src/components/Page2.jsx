import React from "react";
import insuranceImg1 from './companylogos/image1.png' 
import insuranceImg2 from './companylogos/image2.png'
import insuranceImg3 from './companylogos/image3.png'
import insuranceImg4 from './companylogos/image4.png'
import insuranceImg5 from './companylogos/image5.png'


function Page2() {
  const programs = [
    { title: "MERN STACK + GEN AI"},
    { title: "CYBER SECURITY + GEN AI", },
    { title: "JAVA EXPERT", },
    { title: "ADVANCE DIGITAL MARKETING", },
    { title: "UI & UX",  },
    { title: ".NET", },
    { title: "JAVA FULL STACK DEVELOPER + GEN AI", },
    { title: "DATA SCIENCE PROFESSIONAL TRAINING", },
    { title: "PYTHON TRAINING COURSE", },
    { title: "BUSINESS ANALYTICS",  },
    { title: "AWS PROFESSIONAL TRAINING", },
    { title: "SOFTWARE TESTING COURSE", },
    { title: "DATA ANALYTICS USING PYTHON",  },
    { title: "GENERATIVE AI", },
    { title: "POWER BI",  },
    { title: "AUTOCAD",  }
  ];

  return (<>
    <div className="page2">
      <h2 style={{textDecoration:"underline", display:"inline-block"}}>Explore Top Programs</h2>
      <div className="program-grid">
        {programs.map((program, index) => (
          <div key={index} className="program-card">
           
            <span>{program.title}</span>
          </div>
        ))}
      </div>
    </div>
    <div className="page3">
    <h2 >Our Learners Works at</h2>
    <h3 >Ducat Learners Works at some of the leading and innovative organization of <br/> today, solving core business problems</h3>
    </div>
    <div className="company-logos">
   
    <div className='fig'>
      <img src={insuranceImg1} alt="Insurance1" />
    </div>
    <div className='fig'>
      <img src={insuranceImg2} alt="Insurance2" />
    </div>
    <div className='fig'>
      <img src={insuranceImg3} alt="Insurance3" />
    </div>
    <div className='fig'>
      <img src={insuranceImg4} alt="Insurance4" />
    </div>
       <div className='fig'>
      <img src={insuranceImg5} alt="Insurance5" />
    </div>
    </div>
      
    </>
  );
}

export default Page2;

