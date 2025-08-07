import React from "react";
import styled from "styled-components";
const PokemonCards = ({ pokemonData }) => {
  console.log(pokemonData);

  return (
    <>
      <CardContainer>
        {
          <li>
            <div className="content">
              <h1>{pokemonData.name}</h1>
              <img
                src={pokemonData.sprites.other.dream_world.front_default}
                alt={pokemonData.name}
              />
              <button>
                {pokemonData.types
                  .map((current) => current.type.name)
                  .join(", ")}
              </button>

              <div className="details">
                <span>Height : {pokemonData.height} </span>
                <span>Weight : {pokemonData.weight}</span>
                <span>speed : {pokemonData.stats[5].base_stat}</span>
              </div>
              <div className="info">
                <span>Experience : {pokemonData.base_experience}</span>
                <span>
                  {" "}
                  Abilities:{" "}
                  {pokemonData.abilities
                    .map((abilityinfo) => abilityinfo.ability.name)
                    .slice(0, 1)
                    .join(", ")}
                </span>
              </div>
            </div>
          </li>
        }
      </CardContainer>
    </>
  );
};

export default PokemonCards;
const CardContainer = styled.div`
  width: 100%;

  li {
    width: 100%;
    list-style: none;
    height: 45vh;
    border: 2px solid black;
    border-radius: 8px;
    box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 10px;
    background-color: white;
    transition: transform 0.3s ease-in-out;
    background-color: #340534;
    color: white;
    box-shadow: 4px 4px 10px;

    &:hover {
      transform: scale(1.05);
    }

    .content {
      font-size: 1rem;
      text-align: center;

      img {
        object-fit: contain;
        object-position: center;
        max-width: 80%;
        height: 150px;
        margin: auto;
      }

      button {
        padding: 6px 12px;
        background-color: #340534;
        border-radius: 5px;
        color: white;
        border: none;
        margin-top: 8px;
        cursor: pointer;
        transition: background 0.3s;

        &:hover {
          background-color: #5a075a;
        }
      }

      .details,
      .info {
        display: flex;
        justify-content: center;
        gap: 8px;
        flex-wrap: wrap;
        font-size: 0.9rem;
        padding: 0.4rem;
      }
    }
  }
`;
