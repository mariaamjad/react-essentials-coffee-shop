import "./About.css";

export default function About({ image, title, desc }) {
  return (
    <div id="feature">
      <div id="about-img">
        <img src={image} alt={title} />
      </div>
      <div id="about-desc">
        <h4>{title}</h4>
        <p>{desc}</p>
      </div>
    </div>
  );
}
