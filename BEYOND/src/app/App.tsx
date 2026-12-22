import { LayoutPresenter } from "../presenters/LayoutPresenter";
import { AppRoutes } from "./routes";

export function App() {
  return (
    <LayoutPresenter>
      <AppRoutes />
    </LayoutPresenter>
  );
}

export default App;
