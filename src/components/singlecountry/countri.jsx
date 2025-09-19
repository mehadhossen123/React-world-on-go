import React, { useState } from 'react';
import './country.css'

const Countri = ({ country, handleVisitedCountry }) => {
  // console.log(country.capital.capital);
  const [Visited, setVisited] = useState(false);

  const handleVisied = () => {
    if (Visited) {
      setVisited(false);
    } else {
      setVisited(true);
    }
//    if(!Visited){
//      handleVisitedCountry(country);
//    }
handleVisitedCountry(country);
  };

  return (
    <div className={`country ${Visited && "country-visited"}`}>
      <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
      <h3>Name : {country.name.common}</h3>
      <p>Population : {country.population.population}</p>
      <p>Capital : {country.capital.capital}</p>

      <p>
        Area: {country.area.area}{" "}
        {country.area.area > 300000 ? "Big country" : "Small Country"}
      </p>
      <button onClick={handleVisied}>
        {Visited ? "Visited" : "Not visited"}
      </button>
    </div>
  );
};

export default Countri;