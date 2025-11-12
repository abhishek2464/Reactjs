import { useState } from "react";

function Example3() {
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const [mob, setMob] = useState();
  const [color, setColor] = useState();
  const [colorr, setColorr] = useState();
  const [colorrr, setColorrr] = useState();
  const [img, setImg] = useState("/spider.jpg");
  const [bgUrl, setBgUrl] = useState("/pexels-lastly.jpg");
  const [inputUrl, setInputUrl] = useState("");

  return (
    <>
      <div className="main">
        <div className="left">
          <div className="first">
            <input
              type="text"
              placeholder="Enter your name"
              onChange={(e) => setName(e.target.value)}
              value={name}
            />
            <br />
            <input
              type="text"
              placeholder="Enter your email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
            />
            <br />
            <input
              type="text"
              placeholder="Enter your mobile"
              onChange={(e) => setMob(e.target.value)}
              value={mob}
            />
          </div>
          <div className="second">
            <input
              className="color-prev"
              type="color"
              onChange={(e) => setColor(e.target.value)}
              value={color}
            />
            <br />
            <input
              className="color-prev"
              type="color"
              onChange={(e) => setColorr(e.target.value)}
              value={colorr}
            />
            <br />
            <input
              className="color-prev"
              type="color"
              onChange={(e) => setColorrr(e.target.value)}
              value={colorrr}
            />
          </div>
          <div className="alt-images">
            <img src="/imagee1.jpg" onClick={() => setImg("/imagee1.jpg")} />
            <img src="/imagee2.jpg" onClick={() => setImg("/imagee2.jpg")} />
            <img src="/moon.jpg" onClick={() => setImg("/moon.jpg")} />
            <img src="/tree.jpg" onClick={() => setImg("/tree.jpg")} />
          </div>
          <input
            id="diff"
            type="text"
            placeholder="Paste the url here"
            onChange={(e) => setInputUrl(e.target.value)}
            value={inputUrl}
          />
          <button className="btn" onClick={() => setBgUrl(inputUrl)}>
            Change
          </button>
        </div>
        <div className="right">
          <div
            className="profile-card"
            style={{
              backgroundImage: `url(${bgUrl})`,
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
            }}
          >
            <div className="profile-info">
              <p style={{ color: color }}>{name}</p>
              <p style={{ color: colorr }}>{email}</p>
              <p style={{ color: colorrr }}>{mob}</p>
            </div>
            <div className="profile-image">
              <img src={img} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Example3;
