import "./CoffeeCard.css";

export default function CoffeeCard({image, name, price, description}) {
    return (
        <div id="card">
            <div id="card-img">
                <img src={image} alt={name} />
            </div>
            <div id="card-info">
            <h4>{name}</h4>
            <h4>${price}</h4>
            </div>
            <p>{description}</p>
        </div>
    );
}