import React from "react";
import Navigation from "./Navigation";
import { Provider } from "react-redux";
import MyStore from "../../src/redux/reducer/index";

const App = () => {
  return (
    <Provider store={MyStore}>
      <Navigation />
    </Provider>
  );
};

export default App;
