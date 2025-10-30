import { useState } from "react";
import CoreConcept from "./components/CoreConcept.jsx";
import Header from "./components/Header/Header.jsx";
import TabButton from "./components/TabButton.jsx";
import { EXAMPLES } from "./data.js";
import { CORE_CONCEPTS } from "./data.js";

function App() {
  const [selectedTopic, setSelectedTopic] = useState();

  function handleSelect(selectedButton) {
    {
      //vogliamo che selectedButton faccia vedere 'components', 'jsx', 'props', 'state', in base a cosa clicchiamo
    }
    setSelectedTopic(selectedButton);
    console.log(selectedTopic);
  }

  let tabContent = <p>Please select a topic.</p>;

  if (selectedTopic) {
    tabContent = (
      <div id="tab-content">
        {/* in questo caso visto che i nomi (title, description,... sono UGUALI sia in data.js che in <TabButton/> ci basta usare "selectedTopic" e entrare dove vogliamo */}
        <h3>{EXAMPLES[selectedTopic].title}</h3>
        <p>{EXAMPLES[selectedTopic].description}</p>
        <pre>
          <code>{EXAMPLES[selectedTopic].code}</code>
        </pre>
      </div>
    );
  }

  return (
    <div>
      <Header />
      <main>
        <section id="core-concepts">
          <h2>Core Concepts</h2>
          <ul>
            {/*
            <CoreConcept title={CORE_CONCEPTS[0].title} description={CORE_CONCEPTS[0].description} image={CORE_CONCEPTS[0].image} />

             nel caso in cui i nomi dei valori passati es. title, description, image fossero uguali o simili a quelli nel file/api da cui li prendiamo
            possiamo fare così
            <CoreConcept {...CORE_CONCEPTS[1]} />

            <CoreConcept title={CORE_CONCEPTS[2].title} description={CORE_CONCEPTS[2].description} image={CORE_CONCEPTS[2].image} />
            <CoreConcept {...CORE_CONCEPTS[3]} />
            */}

            {CORE_CONCEPTS.map((conceptItem) => (
              <CoreConcept {...conceptItem} />
            ))}
            {/* usiamo il metodo .map per creare un nuovo array in cui inseriamo tutti gli elementi di CORE_CONCEPTS grazie allo SPREAD OPERATOR "..." */}
          </ul>
        </section>
        <section id="examples">
          <h2>Examples</h2>
          {/* <menu> => questo tag può essere usato per creare una lista di bottoni */}
          <menu>
            {/* COMPOSIZIONE DI COMPONENTI => stiamo usando un nostro componente come tag in cui possiamo inserire delle strutture */}
            <TabButton isSelected={selectedTopic === "components"} onSelect={() => handleSelect("components")}>
              Components
            </TabButton>
            <TabButton isSelected={selectedTopic === "jsx"} onSelect={() => handleSelect("jsx")}>
              JSX
            </TabButton>
            <TabButton isSelected={selectedTopic === "props"} onSelect={() => handleSelect("props")}>
              Props
            </TabButton>
            <TabButton isSelected={selectedTopic === "state"} onSelect={() => handleSelect("state")}>
              State
            </TabButton>
          </menu>
        </section>
      </main>
      {/*
      {!selectedTopic && <p>Please select a topic.</p>}

      SI PUO FARE ANCHE: 
      { !selectedTopic ? <p>Please select a topic.</p> : null }     
      
      in questo caso && crea codice nel momento in cui la prima condizione si avvera 
      {selectedTopic && (
        <div id="tab-content">

           in questo caso visto che i nomi (title, description,... sono UGUALI sia in data.js che in <TabButton/> ci basta usare "selectedTopic" e entrare dove vogliamo
          <h3>{EXAMPLES[selectedTopic].title}</h3>
          <p>{EXAMPLES[selectedTopic].description}</p>
          <pre>
            <code>{EXAMPLES[selectedTopic].code}</code>
          </pre>
        </div>
      )}
      */}
      {tabContent}
    </div>
  );
}

export default App;
