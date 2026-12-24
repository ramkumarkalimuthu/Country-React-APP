import "./Cards.css";
import flags from "../assets/flags.png";
import { useEffect } from "react";

const Cards = () => {


    




  return (
    <div className="card-section">
      <div className="container">
        <div className="card-menu">
          <div className="cards-item">
            <div className="flag">
              {" "}
              <img src={flags}></img>
            </div>

            <div className="cards-context">
              {" "}
              <h3>Germany</h3>
              <p>Population: 81,770,900</p>
              <p>Region: Europe</p>
              <p>Capital: Berlin</p>
            </div>
          </div>
          <div className="cards-item">
            <div className="flag">
              {" "}
              <img src={flags}></img>
            </div>

            <div className="cards-context">
              {" "}
              <h3>Germany</h3>
              <p>Population: 81,770,900</p>
              <p>Region: Europe</p>
              <p>Capital: Berlin</p>
            </div>
          </div>
          <div className="cards-item">
            <div className="flag">
              {" "}
              <img src={flags}></img>
            </div>

            <div className="cards-context">
              {" "}
              <h3>Germany</h3>
              <p>Population: 81,770,900</p>
              <p>Region: Europe</p>
              <p>Capital: Berlin</p>
            </div>
          </div>
          <div className="cards-item">
            <div className="flag">
              {" "}
              <img src={flags}></img>
            </div>

            <div className="cards-context">
              {" "}
              <h3>Germany</h3>
              <p>Population: 81,770,900</p>
              <p>Region: Europe</p>
              <p>Capital: Berlin</p>
            </div>
          </div>
          <div className="cards-item">
            <div className="flag">
              {" "}
              <img src={flags}></img>
            </div>

            <div className="cards-context">
              {" "}
              <h3>Germany</h3>
              <p>Population: 81,770,900</p>
              <p>Region: Europe</p>
              <p>Capital: Berlin</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cards;
