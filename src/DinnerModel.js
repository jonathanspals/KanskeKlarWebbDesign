// src/DinnerModel.js
export const model = {
    numberOfGuests: 2,
    dishes: [],
    currentDishId: null,
  
    setCurrentDishId(dishId) {
      this.currentDishId = dishId;
    },
  
    // används av senare tester (TW2.x) och av React-presentern
    setCurrentDish(dishId) {
      this.setCurrentDishId(dishId);
    },
  
    setNumberOfGuests(number) {
      if (!Number.isInteger(number) || number <= 0)
        throw new Error("number of guests not a positive integer");
      this.numberOfGuests = number;
    },
  
    addToMenu(dishToAdd) {
      this.dishes = [...this.dishes, dishToAdd];
    },
  
    removeFromMenu(dishToRemove) {
      function shouldWeKeepDishCB(dish) {
        return dish.id !== dishToRemove.id;
      }
      this.dishes = this.dishes.filter(shouldWeKeepDishCB);
    },
  };