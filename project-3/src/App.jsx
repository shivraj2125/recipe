
import './App.css';
import Main from './Component/Main';
import { Route,Routes } from 'react-router-dom';
import Mealinfo from './Component/Mealinfo';
import Food from "./Components/Food"
import Recipe from './Components/Recipe';
 

function App() { 
  return (
     
    // <Mainpage/>
     
    <Routes>
  <Route path="/" element={<Main />} />
  <Route path="/recipe/:meal" element={<Recipe />} />
</Routes>

      
  );
}
 
export default App;