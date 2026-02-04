import './Gig.css';

const Gig = (props) => {
  return <div id = 'gig'>
  <h3>Artist: {props.name}</h3>
  <img src={props.image} alt="logo" id="logo"></img>
  <p>Little more info: {props.description}</p>
  <p>Date: {props.date}</p>
  <p>Location: {props.location}</p>
  </div>
};

export default Gig;
