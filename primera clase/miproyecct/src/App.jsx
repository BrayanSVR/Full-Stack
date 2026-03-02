import { useState } from 'react'
import Mensaje from './components/icono'
import Navbar from "./components/layout/Navbar"
import Hero from "./components/sections/Hero"
import ProductCard from './components/products/ProductCard'

function App(){
  //cartCount   
  return(
    <>
      <Navbar brand="DevMarket"/>

      <Hero
        title="Aprendiendo React"
        subtitle="Web moderna con los props"
        />

      <ProductCard name="Curso React Prop" price="49"/>
      <ProductCard name="Plantilla SaaS" price="29"/>




    </>
  );
}


export default App;