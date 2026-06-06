import espresso from "./assets/espresso.png";
import cappuccino from "./assets/cappuccino.png";
import icedLatte from "./assets/iced_latte.png";
import mocha from "./assets/mocha.png";
import bean from "./assets/coffee-bean.png";
import heart from "./assets/heart.png";
import shop from "./assets/shop.png";
import locationIcon from "./assets/location.png";
import phoneIcon from "./assets/call.png";
import emailIcon from "./assets/email.png";

export const COFFEES = [
    {
        image: espresso,
        name: "Espresso",
        price: '2.50',
        description: "Strong and bold shot of pure coffee."
    },
    {
        image: cappuccino,
        name: "Cappuccino",
        price: '3.50',
        description: "Perfect balance of esspresso and milk."
    },
    {
        image: icedLatte,
        name: "Iced Latte",
        price: '3.75',
        description: "Cool, smooth and refreshing."
    },
    {
        image: mocha,
        name: "Mocha",
        price: '3.90',
        description: "Rich chocolate meets coffee."
    }
];


export const FEATURES = [
    {
        image: bean,
        title: "Quality Beans",
        desc: "We use only the highest quality beans."
    },
    {
        image: heart,
        title: "Made with Love",
        desc: "Every cup is made with care and passion."
    },
    {
        image: shop,
        title: "Cozy Ambiance",
        desc: "A warm and cozy place to relax and enjoy."
    }
];


export const CONTACTS = [
    {
        icon: locationIcon,
        contact: "123 Coffee St, Bean City"
    },
    {
        icon: phoneIcon,
        contact: "+1 234 567 8900"
    },
    {
        icon: emailIcon,
        contact: "hello@brewbliss.com"
    }
];