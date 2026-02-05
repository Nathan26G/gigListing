import './Gig.css';
import { useState } from "react";

const Gig = (props) => {
  let [buttonPressed, setbuttonPressed] = useState(false)
  let [buttonShow, setbuttonShow] = useState(true)
  const favoriteButton = () =>{
    setbuttonPressed(true)
    setbuttonShow(false)
  }
  return <div id = 'gig'>
  <h3>Artist: {props.name}</h3>
  <img src={props.image} alt="logo" id="logo"></img>
  <p>Little more info: {props.description}</p>
  <p>Date: {props.date}</p>
  <p>Location: {props.location}</p>
  {buttonShow && <button onClick={favoriteButton}>Favorite</button>}
  {buttonPressed && <p>Favorited</p>}
  </div>
};

export default Gig;
