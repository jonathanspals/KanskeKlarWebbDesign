// src/views/sidebarView.jsx
import { dishType, menuPrice, sortDishes } from "../utilities";
import "/src/style.css";

export function SidebarView(props) {
  function onPlusClickACB() {
    props.onNumberChange?.(props.number + 1);
  }

  function onMinusClickACB() {
    props.onNumberChange?.(props.number - 1);
  }

  function dishRowCB(dish) {
    function onDishClickACB() {
      props.onDishChoice?.(dish);
    }
    function onXClickACB() {
      props.onDishRemove?.(dish);
    }
    return (
      <tr key={dish.id}>
        <td>
          <button onClick={onXClickACB}>x</button>
        </td>
        <td>
          <a href="#" onClick={onDishClickACB}>
            {dish.title}
          </a>
        </td>
        <td>{dishType(dish)}</td>
        <td className="alignRight">
          {(dish.pricePerServing * props.number).toFixed(2)}
        </td>
      </tr>
    );
  }

  return (
    <div>
      Sidebar: {props.number} guests, {props.dishes.length} dishes
      <div>
        <button onClick={onMinusClickACB} disabled={props.number === 1}>
          -
        </button>
        {props.number}
        <button onClick={onPlusClickACB}>+</button>

        <table>
          <tbody>
            {sortDishes([...props.dishes]).map(dishRowCB)}
            <tr>
              <td></td>
              <td>Total:</td>
              <td></td>
              <td className="alignRight">
                {(menuPrice(props.dishes) * props.number).toFixed(2)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}