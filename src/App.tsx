import { GlobalStyle } from "./globalStyle";
import "./App.css";

import UsersTable from "./features/users/components/usersTable/UsersTable";

function App() {
  return (
    <>
      <GlobalStyle />
      <div
        style={{ justifyContent: "center", width: "100vw", display: "flex" }}
      >
        <UsersTable />
      </div>
    </>
  );
}

export default App;
