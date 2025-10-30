/*

 export default function TabButton(props) {
  
  return (
    <li>
      <button>{props.children}</button>
      {/* .children => si riferisce al contenuto che si trova tra i tag <TabButton>
      - viene impostato da React
      - non si imposta con gli attributi => <TabButton children="" > 
    </li>
  );
} 

*/

{
  // Si può anche DESTRUTTURARE:
}
export default function TabButton({ children, onSelect, isSelected }) {
  return (
    <li>
      <button className={isSelected ? "active" : undefined} onClick={onSelect}>
        {children}
      </button>
    </li>
  );
}
