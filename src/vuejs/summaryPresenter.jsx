// src/vuejs/summaryPresenter.jsx
import { SummaryView } from "/src/views/summaryView.jsx";
import { shoppingList } from "../utilities.js";

export function Summary(props) {
  const people = props.model.numberOfGuests;
  const ingredients = shoppingList(props.model.dishes);

  return <SummaryView people={people} ingredients={ingredients} />;
}