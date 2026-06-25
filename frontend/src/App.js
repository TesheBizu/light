import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

 
import Books from './Books'
import Add from './Add'
import Update from './Update'
function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Books/>} />
          <Route path="/add" element={<Add/>} />
          <Route path="/Update" element={<Update/>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
