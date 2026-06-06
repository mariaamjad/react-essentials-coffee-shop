import "./Hero.css";
import OrderButton from "../OrderButton/OrderButton";

export default function Hero() {
  return (
    <div id="hero">
      <h1>
        Good Coffee, <br /> <span>Good Mood</span>{" "}
      </h1>
      <p>
        Start your day with the perfect cup of coffee made with love and
        passion.
      </p>
      <OrderButton>Order Now</OrderButton>
    </div>
  );
}
