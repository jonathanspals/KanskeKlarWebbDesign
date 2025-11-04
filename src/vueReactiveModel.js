// src/vueReactiveModel.js
import "/src/teacherFetch.js";
import { reactive } from "vue";
import { model } from "/src/DinnerModel.js";

export const reactiveModel = reactive(model);

window.myModel = reactiveModel;

import { dishesConst } from "/src/dishesConst.js";
window.dishesConst = dishesConst;