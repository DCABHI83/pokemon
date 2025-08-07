import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import styled from "styled-components";
import PokemonCards from "./PokemonCards";
const Pokemon = () => {
  const [pokemon, setPokemon] = useState([]);
  const [inputVal, setInputVal] = useState("");
  const [loading, setLoading] = useState(true);
  const API = "https://pokeapi.co/api/v2/pokemon?limit=200";
  const fetchPokemon = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();
      const deatiledPokemonData = data.results.map(async (value, index) => {
        const res = await fetch(value.url);
        const data = await res.json();
        return data;
      });
      const detailedResponses = await Promise.all(deatiledPokemonData);

      setPokemon(detailedResponses);
      setLoading(false)
    } catch (error) {
      console.log(error.message);
      setLoading(false)
    }
  };

  useEffect(() => {
    fetchPokemon();
  }, []);

  if(loading){
    return <h1>Loading...</h1>

  }
  const searchData = pokemon.filter((value) => {
    return value.name.toLowerCase().includes(inputVal.toLowerCase());
  });
  return (
    <>
      <MainContainer>
        <h1>Pokemon Playing Cards </h1>
        <div className="pokemon-search">
          <label htmlFor="search"> </label>
          <input
            type="text"
            placeholder="search pokemon"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
          />
        </div>
        <ul>
          {searchData.map((value, index) => {
            return <PokemonCards key={value.id} pokemonData={value} />;
          })}
        </ul>
      </MainContainer>
    </>
  );
};

export default Pokemon;
const MainContainer = styled.div`
  width: 100%;
  min-height: 100vh;
  text-align: center;
  background-color: #2c032c;
  padding: 20px;
  h1{
    color: white;
  }
  
  .pokemon-search {
    margin-bottom: 20px;
    
    input {
      width: 50%;
      padding: 12px;
      font-size: 16px;
      border-radius: 8px;
      border: 2px solid white;
      background-color:  #2c032c;
      outline: none;
      transition: all 0.3s ease-in-out;
      box-shadow: 4px 4px 10px white;

      &:focus {
        border-color: #ffcc00;
        background-color: white;
      }
    }
  }

  ul {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
    padding: 20px;
    list-style: none;
    align-items: stretch;
  }
`;


