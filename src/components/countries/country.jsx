import React, { use, useState } from 'react';
import Countri from '../singlecountry/countri';
import './countries.css'
const Country = ({ CountiesPromise }) => {
    const countriesData=use(CountiesPromise);
    const countries=countriesData.countries;
    const [visitedCountry,setVisitedCountry]=useState([]);
    const handleVisitedCountry = (country) => {
    //   console.log("Hi I am Visited Country ", country);
      const newVisitedCountry=[...visitedCountry,country]
      setVisitedCountry(newVisitedCountry);
    };
    
    
  return (
    <div>
      <h2>Total Countries : {countries.length} </h2>
      <p>Total visited country : {visitedCountry.length}</p>

      <ol>
        {visitedCountry.map((counsry) => (
          <li key={counsry.cca3.cca3}>{counsry.name.common}</li>
        ))}
      </ol>

      <div className="countries">
        {countries.map((country) => (
          <Countri
            key={country.cca3.cca3}
            country={country}
            handleVisitedCountry={handleVisitedCountry}
          ></Countri>
        ))}
      </div>
    </div>
  );
};

export default Country;