import React, { use } from 'react';
import Countri from '../singlecountry/countri';
import './countries.css'
const Country = ({ CountiesPromise }) => {
    const countriesData=use(CountiesPromise);
    const countries=countriesData.countries;
    console.log(countries);
    
  return (
    <div>
      <h2>Total Countries : {countries.length} </h2>
      <div className="countries">
        {countries.map((country) => (
          <Countri key={country.cca3.cca3} country={country}></Countri>
        ))}
      </div>
    </div>
  );
};

export default Country;