import React from 'react';
import "./Herosection.css"
import { Link } from 'react-router-dom';


const HeroSection = () => {
  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <img src="https://live.staticflickr.com/65535/52716095647_859cacbb33.jpg" alt="Beautiful Hair" />
          <div className="hero-text">
            <h1>Your hair has its own rhythm—listen to it, nurture it, and let it thrive.</h1>
            <p>Discover our follicle fusion techniques and personalized hair treatments.</p>
            <Link to="/questionnaire">
  <button>Get Started</button>
</Link>

          </div>
        </div>
      </section>

      <section id="services">
        <h2>How it Works?</h2>
        <div className="service-grid">
          {/* Repeated service boxes */}
          <div className="service-box">
            <img src="https://nephrology.wustl.edu/app/uploads/2017/01/hair600440.jpg" alt="Service 1" />
            <h3>A Deep Dive into Your Roots</h3>
            <p>Your scalp is the secret map to your hair’s health! Our high-resolution imaging unlocks deep insights into follicle density, oil balance, and hidden concerns, paving the way for a perfectly tailored treatment plan.</p>
          </div>
          <div className="service-box">
            <img src="https://www.risusclinic.com/uploads/thumb/2023/05/fue-sac-ekim-yontemi2.jpg" alt="Service 2" />
            <h3>Decoding Your Hair’s Story</h3>
            <p>Your hair has a history, and we want to understand it! Through a detailed questionnaire, we assess your lifestyle, haircare habits, diet, and environmental exposure. By combining this with scalp imaging results, we uncover hidden patterns and triggers affecting your hair health.</p>
          </div>
          <div className="service-box">
            <img src="https://www.1mg.com/articles/wp-content/uploads/2024/07/shutterstock_2223066983.jpg" alt="Service 3" />
            <h3>Your Perfect Match</h3>
            <p>No more trial and error! Our system generates a personalized haircare plan based on your unique scalp and hair needs. From nutrient-rich serums to targeted treatments, you’ll receive a regimen designed to restore, strengthen, and enhance your hair’s natural beauty.</p>
          </div>
          <div className="service-box">
            <img src="https://m.media-amazon.com/images/I/61uaD4RRZBL._AC_UF1000,1000_QL80_.jpg" alt="Service 4" />
            <h3>See Real Results Over Time</h3>
            <p>Your journey doesn’t stop at recommendations—we track your progress! Regular check-ins allow us to monitor improvements, tweak your regimen, and ensure that your hair is on the best possible path to long-term health and growth.</p>
          </div>
        </div>
      </section>

      <section id="analysis">
        <h2>What you get?</h2>
        <div className="service-grid">
          <div className="service-box">
            <img src="https://ik.imagekit.io/ytissbwn8/Screenshot_20-5-2025_95659_ik.imagekit.io.jpeg" alt="Beautiful Hair" />
            <h3>Precision Scalp Analysis</h3>
            <p>Our advanced imaging and AI-driven diagnostics map your scalp health, follicle density, and hair condition, revealing the root causes of hair concerns.</p>
          </div>
          <div className="service-box">
            <img src="https://topclasscosmetics.com/cdn/shop/collections/New_Project_-_2023-03-10T115528.727.jpg?v=1687511635" alt="Beautiful Hair" />
            <h3>Tailored Solutions</h3>
            <p>Say goodbye to one-size-fits-all routines! Our system creates a custom treatment plan designed to restore, nourish, and strengthen your unique hair type. </p>
          </div>
          <div className="service-box">
            <img src="https://media.istockphoto.com/id/181956663/photo/food-pyramid.jpg?s=612x612&w=0&k=20&c=TXLnzvc8-pJ1PTN6Mx9-v3F9Wm5DHuxTIt06qBPRlbw=" alt="Beautiful Hair" />
            <h3>Smart Nutrition Plans</h3>
            <p>Healthy hair starts from the inside! Our expert-backed diet plans boost hair growth, reduce shedding, and enhance scalp health with the right nutrients.</p>
          </div>
          <div className="service-box">
            <img src="https://theteachingdelusion.com/wp-content/uploads/2022/03/new.png" alt="Beautiful Hair" />
            <h3>Progress Tracking</h3>
            <p>Your hair journey is measurable! With regular check-ins, we track improvements, refine treatments, and ensure your locks stay on the path to perfection.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeroSection;
