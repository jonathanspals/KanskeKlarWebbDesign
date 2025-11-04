// src/vuejs/index.jsx
import { createApp, h } from "vue";
import { VueRoot } from "./VueRoot.jsx";
import { reactiveModel } from "../vueReactiveModel.js";

window.React = { createElement: h };   // krävs för testerna

const rootJSX = <VueRoot model={reactiveModel} />;

const app = createApp(() => rootJSX);

app.mount("#root");