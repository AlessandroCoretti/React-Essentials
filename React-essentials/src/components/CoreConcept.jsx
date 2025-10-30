export default function CoreConcept({ image, title, description }) {
  {
    /* le parentesi graffe servono per destrutturare il primo parametro della funzione, in questo caso, props */
    // i valori nelle graffe devono avere lo stesso nome di quelli presenti nel data.js e delle prop in <CoreConcepts/>
  }
  return (
    <li>
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
    </li>
  );
}
