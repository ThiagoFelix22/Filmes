
import { Link } from 'react-router-dom';
import './style.css';

function Header(){
  return(
    <header>
      <Link className="logo" to="/">PrimeFlix</Link>
      <Link className="favorito" to="/favorito">Meus filmes</Link>
    </header>
  )
}

export default Header;