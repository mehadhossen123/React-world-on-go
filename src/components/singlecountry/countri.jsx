import React from 'react';
import './country.css'

const Countri = ({country}) => {
    console.log(country.capital.capital);
    
    return (
      <div className='country'>
        <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
        <h3>Name : {country.name.common}</h3>
        <p>Population : {country.population.population}</p>
        <p>Capital : {country.capital.capital}</p>
      </div>
    );
};

export default Countri;