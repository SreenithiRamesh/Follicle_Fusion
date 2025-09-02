import React from "react";
import './ProductRecommendations.css';

const products = [
    {
    id: 1,
    name: "Hydrating Shampoo for Dry Scalp",
    brand: "FollicleCare",
    image: "https://m.media-amazon.com/images/I/41jr41E77ZL._SX522_.jpg",
    ingredients: {
      "Aloe Vera": "15%",
      "Coconut Oil": "10%",
      "Tea Tree Oil": "5%",         // Has antifungal & antibacterial properties, helps dandruff
      "Glycerin": "3%"
    },
    suitableConditions: ["dryness", "flakiness", "dandruff"], // added dandruff because Tea Tree Oil helps dandruff and flakiness
    suitableHairTypes: ["dry", "curly", "coily"],
    unsuitableConditions: ["oily", "scalp acne"],
    weatherRecommendations: {
      temperature: { min: 15, max: 35 },
      humidity: { min: 30, max: 70 }
    },
    waterQualityRecommendations: ["hard", "medium"],
    price: 12.99,
    rating: 4.5,
    matchPercentage: 85
  },
 
    {
    id: 9,
    name: "Intensive Scalp Repair Mask",
    brand: "HealRoot",
    image: "https://static.thcdn.com/images/large/original//productimg/1600/1600/11927424-1574713644451684.jpg",
    ingredients: {
      "Ceramides": "4%",
      "Niacinamide": "3%",
      "Zinc Pyrithione": "1%"
    },
    suitableConditions: ["dandruff","scalp irritation"],
    suitableHairTypes: ["all"],
    unsuitableConditions: ["oily scalp"],
    weatherRecommendations: {
      temperature: { min: 10, max: 30 },
      humidity: { min: 35, max: 75 }
    },
    waterQualityRecommendations: ["all"],
    price: 25.99,
    rating: 4.7,
    matchPercentage: 87
  },
    {
    id: 10,
    name: "Cooling Anti-Dandruff Scalp Spray",
    brand: "FreshScalp",
    image: "https://m.media-amazon.com/images/I/51HocRFkSML.jpg",
    ingredients: {
      "Menthol": "2%",
      "Salicylic Acid": "1.5%",
      "Chamomile Extract": "3%"
    },
    suitableConditions: ["dandruff", "itchy scalp"],
    suitableHairTypes: ["all"],
    unsuitableConditions: ["sensitive scalp"],
    weatherRecommendations: {
      temperature: { min: 20, max: 40 },
      humidity: { min: 40, max: 85 }
    },
    waterQualityRecommendations: ["all"],
    price: 17.5,
    rating: 4.2,
    matchPercentage: 83
  },
  {
    id: 2,
    name: "Anti-Dandruff Therapeutic Shampoo",
    brand: "ScalpScience",
    image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcR-XiDhmQ-l37J1m7ihC5_pLd6MbExltkySDlQyOXHv5ij1j-SORS_F0tiqo8pw3OiGcqLnlgNRHks3sSiM1p1DUpuhBSjA-ujHlw3_tENaHA58T023t58TBA",
    ingredients: {
      "Ketoconazole": "2%",          // Antifungal effective against dandruff yeast Malassezia
      "Zinc Pyrithione": "1%",       // Antimicrobial & antifungal
      "Peppermint Oil": "3%"         // Soothing, cooling effect
    },
    suitableConditions: ["dandruff"],
    suitableHairTypes: ["all"],
    unsuitableConditions: ["sensitive scalp"],
    weatherRecommendations: {
      temperature: { min: 10, max: 40 },
      humidity: { min: 20, max: 90 }
    },
    waterQualityRecommendations: ["all"],
    price: 15.99,
    rating: 4.7,
    matchPercentage: 92
  },
      {
    id: 6,
    name: "Soothing Anti-Dandruff Scalp Serum",
    brand: "DermaPure",
    image: "https://i.mscwlns.co/mosaic-wellness/image/upload/v1642668775/New%20hero%20images/KetoPower_-Lotion.png?tr=w-500,c-at_max",
    ingredients: {
      "Salicylic Acid": "1.5%",
      "Zinc Pyrithione": "1%",
      "Aloe Vera": "10%"
    },
    suitableConditions: ["dandruff", "itchy scalp"],
    suitableHairTypes: ["all"],
    unsuitableConditions: ["sensitive scalp"],
    weatherRecommendations: {
      temperature: { min: 10, max: 35 },
      humidity: { min: 20, max: 80 }
    },
    waterQualityRecommendations: ["all"],
    price: 19.99,
    rating: 4.6,
    matchPercentage: 88
  },

  
  {
    id: 8,
    name: "Gentle Daily Anti-Dandruff Conditioner",
    brand: "ScalpKind",
    image: "https://m.media-amazon.com/images/I/71PO8rX0yeL._AC_UF1000,1000_QL80_.jpg",
    ingredients: {
      "Tea Tree Oil": "3%",
      "Peppermint Oil": "2%",
      "Panthenol": "1%"
    },
    suitableConditions: ["dandruff", "dry scalp"],
    suitableHairTypes: ["all"],
    unsuitableConditions: ["oily scalp"],
    weatherRecommendations: {
      temperature: { min: 15, max: 35 },
      humidity: { min: 30, max: 70 }
    },
    waterQualityRecommendations: ["soft", "medium"],
    price: 14.5,
    rating: 4.3,
    matchPercentage: 82
  },
    {
    id: 7,
    name: "Deep Cleansing Anti-Dandruff Shampoo",
    brand: "ClearScalp",
    image: "https://deyga.in/cdn/shop/files/Anti_dandruff_1024x1024.jpg?v=1744349909",
    ingredients: {
      "Coal Tar": "0.5%",
      "Salicylic Acid": "2%",
      "Menthol": "1%"
    },
    suitableConditions: ["dandruff", "psoriasis"],
    suitableHairTypes: ["all"],
    unsuitableConditions: ["color-treated", "sensitive scalp"],
    weatherRecommendations: {
      temperature: { min: 5, max: 40 },
      humidity: { min: 25, max: 85 }
    },
    waterQualityRecommendations: ["all"],
    price: 16.99,
    rating: 4.4,
    matchPercentage: 90
  },
  {
    id: 9,
    name: "Intensive Scalp Repair Mask",
    brand: "HealRoot",
    image: "https://static.thcdn.com/images/large/original//productimg/1600/1600/11927424-1574713644451684.jpg",
    ingredients: {
      "Ceramides": "4%",
      "Niacinamide": "3%",
      "Zinc Pyrithione": "1%"
    },
    suitableConditions: ["dandruff","scalp irritation"],
    suitableHairTypes: ["all"],
    unsuitableConditions: ["oily scalp"],
    weatherRecommendations: {
      temperature: { min: 10, max: 30 },
      humidity: { min: 35, max: 75 }
    },
    waterQualityRecommendations: ["all"],
    price: 25.99,
    rating: 4.7,
    matchPercentage: 87
  },
 
  {
    id: 11,
    name: "Balancing Anti-Dandruff Hair Oil",
    brand: "Oilveda",
    image: "https://m.media-amazon.com/images/I/61wMoMYdqrL.jpg",
    ingredients: {
      "Neem Oil": "5%",
      "Tea Tree Oil": "4%",
      "Eucalyptus Oil": "3%"
    },
    suitableConditions: ["dandruff", "scalp acne"],
    suitableHairTypes: ["all"],
    unsuitableConditions: ["oily scalp"],
    weatherRecommendations: {
      temperature: { min: 15, max: 35 },
      humidity: { min: 30, max: 70 }
    },
    waterQualityRecommendations: ["soft", "medium"],
    price: 20.99,
    rating: 4.6,
    matchPercentage: 86
  },
  {
    id: 12,
    name: "Anti-Dandruff Leave-In Treatment",
    brand: "ScalpEssence",
    image: "https://m.media-amazon.com/images/I/61PczYwx8aL.jpg",
    ingredients: {
      "Climbazole": "1%",
      "Aloe Vera": "8%",
      "Panthenol": "2%"
    },
    suitableConditions: ["dandruff", "seborrheic dermatitis"],
    suitableHairTypes: ["all"],
    unsuitableConditions: ["sensitive scalp"],
    weatherRecommendations: {
      temperature: { min: 10, max: 30 },
      humidity: { min: 20, max: 75 }
    },
    waterQualityRecommendations: ["all"],
    price: 21.99,
    rating: 4.5,
    matchPercentage: 89
  },  {
    id: 5,
    name: "Oily Scalp Balancing                               Shampoo",
    brand: "SebumControl",
    image: "https://static.beautytocare.com/media/catalog/product/n/e/neutrogena-t-gel-shampoo-oily-hair-250ml_1.jpg",
    ingredients: {
      "Salicylic Acid": "2%",        // Helps exfoliate scalp, reduces flakes
      "Witch Hazel": "5%",           // Anti-inflammatory, reduces irritation
      Charcoal: "3%"                 // Detoxifying, absorbs excess oils
    },
    suitableConditions: ["oily", "scalp acne", "dandruff"],  // added dandruff here, as oily scalps can worsen dandruff
    suitableHairTypes: ["straight", "wavy"],
    unsuitableConditions: ["dry", "color-treated"],
    weatherRecommendations: {
      temperature: { min: 20, max: 45 },
      humidity: { min: 50, max: 95 }
    },
    waterQualityRecommendations: ["hard"],
    price: 14.99,
    rating: 4.4,
    matchPercentage: 80
  },
];


const ProductRecommendations = () => {
  return (
<div className="container">
      <h2 className="title">Recommended Products</h2>
      <div className="grid">
        {products.map((product) => (
          <div key={product.id} className="card">
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
            />
            <h3 className="product-name">{product.name}</h3>
            <p className="brand">Brand: {product.brand}</p>

           <div className="ingredients">
  <h3>Key Ingredients:</h3>
  <div className="ingredients-list">
    {Object.entries(product.ingredients).map(([ingredient, percent]) => (
      <span key={ingredient} className="ingredient-item">
        {ingredient}: {percent}
      </span>
    ))}
  </div>
</div>

<div className="product-details">
  <p><strong>Suitable for conditions:</strong> {product.suitableConditions.join(', ')}</p>
  <p><strong>Suitable for hair types:</strong> {product.suitableHairTypes.join(', ')}</p>
  <p><strong>Not suitable for:</strong> {product.unsuitableConditions.join(', ')}</p>
</div>

<div className="price-rating-buttons">
  <button className="price-button">Price: ${product.price.toFixed(2)}</button>
  <button className="rating-button">Rating: {product.rating} ⭐</button>
</div>



            <div className="match-container">
              <p>Match Percentage: {product.matchPercentage}%</p>
              <div className="progress-bar-bg">
                <div
                  className="progress-bar-fill"
                  style={{ width: `${product.matchPercentage}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

  );
};

export default ProductRecommendations;
