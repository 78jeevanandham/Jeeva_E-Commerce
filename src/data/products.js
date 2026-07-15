import amplifier_2_1_Img from '../assets/images/2.1_amplifier_with_sub.png';
import amplifier_5_1_Img from '../assets/images/5.1_amplifier.png';
import speackerImg from '../assets/images/8_inch_speacker_with_twitter.png';//
import subwooferImg from '../assets/images/subwoofer2000.png';//

const productsData = [
  {
    "id": 1,
    "name": "2.1 Amplifier with sub",
    "price": 3500,
    "category": "Electronics",
    "image": amplifier_2_1_Img, // Using the imported file reference
    "description": "Upgrade your home audio setup with the Matrix 300W 2.1 Channel Amplifier. Featuring a sleek, brushed-metal chassis and precision analog tuning, this amplifier delivers punching bass, crisp trebles, and a dedicated subwoofer control to bring your music and movies to life. Equipped with modern Bluetooth, USB, and AUX connectivity, it is the ultimate powerhouse for your custom sound system."
  },
  {
    "id": 2,
    "name": "8 inch speacker with twitter",
    "price": 1500,
    "category": "Electronics",
    "image": speackerImg, // Using the imported file reference
    "description": "Experience studio-quality audio depth with the Philips 8-Inch High-Performance Speaker Box. Built with a dual-way acoustic design, it houses a massive 8-inch low-frequency woofer protected by a signature honeycomb grille, dual bass reflex ports, and a dedicated top-mounted dome tweeter. Encased in a premium textured acoustic cabinet, it balances deep, resonant bass with crystal-clear high frequencies."
  },
  {
    "id": 3,
    "name": "5.1 Amplifier with sub",
    "price": 8000,
    "category": "Electronics",
    "image": amplifier_5_1_Img, // Using the imported file reference
    "description": "The MATRIX 6300 Watts Amplifier is a robust and highly customizable central hub designed to power a complete 5.1 surround sound home theater system. Housed in a durable, industrial-style chassis with a ventilated black top and a sleek matte gray front panel, it offers extensive control over every aspect of your audio experience."
  },
  {
    "id": 4,
    "name": "8 inch subwoofer",
    "price": 2000,
    "category": "Electronics",
    "image": subwooferImg, // Using the imported file reference
    "description": "Add deep, resonant bass to your audio setup with this custom-built 8-inch passive subwoofer. Designed for enthusiasts who demand punchy low-end frequencies, this unit is housed in a heavy-duty, acoustically tuned wooden enclosure. It is the perfect companion for your 2.1 or 5.1 channel home theater amplifiers."
  }
  
];

export default productsData;