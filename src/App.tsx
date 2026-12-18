import "./App.css";
import NavBar from "./components/NavBar";
import NavBarButton from "./components/NavBarButton";
import TempTable from "./components/TempTable";
import TempTableElement from "./components/TempTableElement";

function App() {
  return (
    <>
      <h1 className="app-title">Stateye</h1>
      <NavBar className="nav-bar">
        <NavBarButton onClick={() => console.log("1")}>Button 1</NavBarButton>
        <NavBarButton onClick={() => console.log("2")}>Button 2</NavBarButton>
        <NavBarButton onClick={() => console.log("3")}>Button 3</NavBarButton>
      </NavBar>
      <TempTable header="Temperatures" className="list-group temperature-table">
        <TempTableElement className="list-group-item temperature-table-element">
          Null
        </TempTableElement>
      </TempTable>
    </>
  );
}

export default App;
