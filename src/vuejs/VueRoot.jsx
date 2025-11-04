// root komponenten som samlar vela vue-gränssnittet 
// app/vy här importerar vi allt som kommer synas i vyn 

//ex import card from './Card.jsx'  -- då importerar vi funktionen cad från filen Card.jsx
// i filen där vi gör functionen måste vi return och skriver all kod i () och sen export default Card 


// src/vuejs/VueRoot.jsx
import { Sidebar } from "./sidebarPresenter.jsx";
import { Summary } from "./summaryPresenter.jsx";

export function VueRoot(props) {
  return (
    <div>
      <div>
        <Sidebar model={props.model} />
      </div>
      <div>
        <Summary model={props.model} />
      </div>
    </div>
  );
}

