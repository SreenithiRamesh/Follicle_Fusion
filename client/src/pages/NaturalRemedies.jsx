// src/pages/NaturalRemedies.jsx

import React from "react";
import "./NaturalRemedies.css";
import { FaLeaf, FaInfoCircle, FaHandPaper, FaClock } from "react-icons/fa";


const NaturalRemedies = () => {
  const remedies = [
    
    {
      name: "Aloe Vera Scalp Mask",
      image: "https://saint-charles.eu/cdn/shop/articles/BLOG_HEADERS-31.png?v=1665047510",
      ingredients: "Fresh Aloe Vera Gel",
      howItWorks: "Soothes inflammation and hydrates dry, itchy scalp.",
      howToUse: "Apply directly to scalp, leave for 30 mins, wash off.",
      frequency: "3 times/week",
    },
    {
      name: "Neem Leaf Paste",
      image: "https://static.toiimg.com/thumb/imgsize-1522850,msid-118062692,width-600,height-335,resizemode-75/118062692.jpg",
      ingredients: "Neem Leaves + Water",
      howItWorks: "Neem has powerful antifungal and antibacterial properties.",
      howToUse: "Grind leaves to paste, apply on scalp, wait 20 mins, rinse.",
      frequency: "1–2 times/week",
    },
    {
      name: "Yogurt and Honey Mask",
      image: "https://beautifullyalive.org/wp-content/uploads/2017/02/1-honey-yogurt.jpg",
      ingredients: "Plain Yogurt + Honey",
      howItWorks: "Yogurt cools scalp; honey is a humectant with antimicrobial properties.",
      howToUse: "Apply on scalp and hair, leave for 30 mins, rinse with mild shampoo.",
      frequency: "Once a week",
    },
    {
      name: "Fenugreek Seed Paste",
      image: "https://static.toiimg.com/thumb/msid-103019315,imgsize-283300,width-400,resizemode-4/103019315.jpg",
      ingredients: "Soaked Fenugreek Seeds",
      howItWorks: "Reduces inflammation, strengthens hair roots, and fights dandruff.",
      howToUse: "Soak overnight, grind, apply paste, leave 30 mins, rinse.",
      frequency: "2 times/week",
    },
    {
      name: "Tea Tree Oil Rinse",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJBLsdUFBS9Y_bRQS3FDoOVb2OnI57I-_7LGLbgmXzJALoY7CVTe0Z4U8pQUnuF6eTWKA&usqp=CAU",
      ingredients: "Tea Tree Oil + Water",
      howItWorks: "Has antifungal properties that reduce Malassezia, the main dandruff-causing fungus.",
      howToUse: "Mix 5 drops in 1 cup of water, apply after shampoo, leave for 10 min, rinse.",
      frequency: "2 times/week",
    },
    {
      name: "Apple Cider Vinegar Wash",
      image: "https://ik.imagekit.io/ytissbwn8/Screenshot%202025-05-19%20222606.png",
      ingredients: "Apple Cider Vinegar + Water (1:1)",
      howItWorks: "Balances scalp pH and prevents fungal growth.",
      howToUse: "Apply after shampoo, massage into scalp, leave 5 mins, rinse.",
      frequency: "1–2 times/week",
    },
  ];

  return (
    <div className="remedies-container">
      <h2 className="remedies-title">Natural Remedies for Dandruff</h2>
      <div className="remedies-grid">
        {remedies.map((remedy, index) => (
          <div key={index} className="remedy-card">
            <img src={remedy.image} alt={remedy.name} className="remedy-image" />
            <h3 className="remedy-name">{remedy.name}</h3>

<p className="remedy-info">
  <FaLeaf className="icon" /> <strong>Ingredients:</strong> {remedy.ingredients}
</p>
<p className="remedy-info">
  <FaInfoCircle className="icon" /> <strong>How It Works:</strong> {remedy.howItWorks}
</p>
<p className="remedy-info">
  <FaHandPaper className="icon" /> <strong>How to Use:</strong> {remedy.howToUse}
</p>
<p className="remedy-info">
  <FaClock className="icon" /> <strong>Frequency:</strong> {remedy.frequency}
</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NaturalRemedies;
