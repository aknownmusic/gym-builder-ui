declare module "react-dom/client" {
  import * as ReactDOM from "react-dom";
  export const createRoot: ReactDOM.Root["createRoot"];
  export default ReactDOM;
}
