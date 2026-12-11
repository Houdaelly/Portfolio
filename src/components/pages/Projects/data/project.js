// data/project.js
import Clothing_Store from "../../../../assets/Clothing_Store.png";
import Blood_Donation from "../../../../assets/Donation.png";
import Portfolio from "../../../../assets/Portfolio.png";
import Cardio_AI from "../../../../assets/Cardio_Ai.png";
import Cinmood from "../../../../assets/Cinemood.png";
import cine1 from "../../../../assets/projects/cinemood/1.png";
import cine2 from "../../../../assets/projects/cinemood/2.png";
import cine3 from "../../../../assets/projects/cinemood/3.png";
import cloth1 from "../../../../assets/projects/clothing-store/1.png";
import cloth2 from "../../../../assets/projects/clothing-store/2.png";
const projects = [
  {
    slug: "clothing-store",
    type: "design",
    name: "clothing store",
    description:
      "A clean, modern UI/UX design for an online clothing store, covering product browsing, item details, and a simple checkout flow.",
    tools: ["figma"],
    image: Clothing_Store,
    color: "#fff3b2",
     authors: [
      { name: "Kherbachi Nourelhouda", role: "Designer", link: "https://github.com/Houdaelly" },
    ],
    gallery: [
  { image: cloth1, text: "Home page: a boutique hero banner, category shortcuts, and product sections with clear cards." },
  { image: cloth2, text: "Product page: a split layout with a large photo and options for color, size and quantity." },
],
  },
  {
    slug: "cardio-ai",
    type: "app",
    name: "cardio ai",
    description:
      "A mobile app that uses AI to help users monitor their heart health and get insights from their cardiac data.",
    tools: ["react native", "typescript"],
    image: Cardio_AI,
    color: "#ffc9c9",
     authors: [
      { name: "Kherbachi Nourelhouda", role: "Developer", link: "https://github.com/Houdaelly" },
      { name: "Azibi Malak", role: "Developer", link: "https://github.com/malakazibi39-rgb" },
    ],
  },
  {
    slug: "portfolio",
    type: "design",
    name: "portfolio",
    description:
      "My personal portfolio, designed and built to showcase my projects, skills, and experience in a clear and creative way.",
    tools: ["react"],
    image: Portfolio,
    color: "#fff3b2",
     authors: [
      { name: "Kherbachi Nourelhouda", role: "Developer", link: "https://github.com/Houdaelly" },
    ],
  },
  {
    slug: "blood-donation",
    type: "website",
    name: "Blood Donation",
    description:
      "A web platform that connects blood donors with people in need, making it easier to register as a donor and find donation requests.",
    tools: ["react"],
    image: Blood_Donation,
    color: "#d2fec6",
    authors: [
      { name: "Kherbachi Nourelhouda", role: "Developer", link: "https://github.com/Houdaelly" },
    ],
  },
    {
    slug: "cinemood",
    type: "ai",
    name: "CineMood",
    description:
      "An AI-powered movie recommender that analyzes your mood with natural language processing and suggests films that match how you feel.",
    tools: ["streamlit", "python", "nlp", "machine learning"],
    image: Cinmood,
    color: "#a5b7ff",
    authors: [
      { name: "Kherbachi Nourelhouda", role: "Developer", link: "https://github.com/Houdaelly" },
      { name: "Graichi Ikram", role: "Developer", link: "https://github.com/ikramgraichi" },
    ],
    links: {
      github: "https://github.com/Houdaelly/imdb-sentiment-app",
      live: "https://imdb-sentiment-app-ruvsrhb9xbb4qfn95ifx9j.streamlit.app/", 
    },
    gallery: [
  { image: cine1, text: "The landing page: a cinema-themed interface that asks whether a movie review is positive or negative." },
  { image: cine2, text: "The user pastes a movie review into the text box and clicks Action! to run the model." },
  { image: cine3, text: "The result is shown as a ticket with the verdict (Positive or Negative) and the model's confidence score." },
],
  },
];

export default projects;