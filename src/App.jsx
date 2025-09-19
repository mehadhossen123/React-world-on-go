
import { Suspense } from 'react';
import './App.css'
import Country from './components/countries/country'
const CountiesPromise = fetch("https://openapi.programming-hero.com/api/all")
.then(res=>res.json());

function App() {
  

  return (
    <>
      <Suspense fallback={"Data is loding......"}>
        <Country CountiesPromise={CountiesPromise}></Country>
      </Suspense>
    </>
  );
}

export default App
