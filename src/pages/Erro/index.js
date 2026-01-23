import { Link } from "react-router-dom";
import './erro.css';
function Erro(){
  return(
    <div className="erro">
      <h1>Error 404 - Página não encontrada</h1>
      <Link to="/">Ir para Home</Link>
    </div>
 )}

 export default Erro;