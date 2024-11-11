import { createRoot } from "react-dom/client";
import "./index.css";
import { StrictMode } from "react";
import { routes } from "./routes/index.tsx";
import { RouterProvider } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./store/store.ts";

createRoot(document.getElementById("root")!).render(

  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={routes} />
    </Provider>
  </StrictMode>
);
