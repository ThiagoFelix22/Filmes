

import { BrowserRouter, Routes, Route } from "react-router-dom";

 import Home  from "./Home";
 import Filme from "./Filme";

 import Header from "./components/Header";
 import Erro from "./Erro";
 import Favoritos from "./Favoritos";

 function RoutesApp(){
  return(
    <BrowserRouter>
     <Header/>
     <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/filme/:id" element={<Filme />}></Route>
      <Route path="/favorito" element={ <Favoritos/> }></Route>
      <Route path="*" element={<Erro />}></Route>
     </Routes>
    </BrowserRouter>
  )
 }
  export default RoutesApp;