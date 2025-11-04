// src/vuejs/sidebarPresenter.jsx
import { SidebarView } from "../views/sidebarView.jsx";

export function Sidebar(props) {
  const number = props.model.numberOfGuests;
  const dishes = props.model.dishes;

  function onNumberChangeACB(newNumber) {
    props.model.setNumberOfGuests(newNumber);
  }

  function onDishChoiceACB(dish) {
    // TW1.5 Vue använder setCurrentDishId
    props.model.setCurrentDishId(dish.id);
  }

  function onDishRemoveACB(dish) {
    props.model.removeFromMenu(dish);
  }

  return (
    <SidebarView
      number={number}
      dishes={dishes}
      onNumberChange={onNumberChangeACB}
      onDishChoice={onDishChoiceACB}
      onDishRemove={onDishRemoveACB}
    />
  );
}