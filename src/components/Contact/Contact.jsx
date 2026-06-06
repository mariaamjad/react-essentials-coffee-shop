import "./Contact.css";

export default function Contact( {icon, contact} ) {
    return (
        <div id="contact">
            <img src={icon} alt="alt text" />
            <p>{contact}</p>
        </div>
    );
}