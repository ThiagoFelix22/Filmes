import { useEffect, useState } from "react";
import api from "../../services/api";
import './filme.css';
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";

function Filme(){
  const { id } = useParams();
  const [filme, setFilme] = useState({});
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(()=>{
    async function loadFilmes(){
      await api.get(`movie/${id}`, {
        params: {
          api_key: 'a51d277bb70f43a5b89b2f9f81e6c6bb',
          language: 'pt-BR',
          page: 1,
        }
      })
      .then((response)=>{
        setFilme(response.data);
        setLoading(false);
      })
      .catch(()=>{
        console.log('Filme não encontrado');
        navigate('/');
      })
    }
    loadFilmes();
  }, [navigate, id]);

  function salvarfilme(){
    const minhaLista = localStorage.getItem('@primeflix');
    let filmesSalvos = JSON.parse(minhaLista) || [];

    const hasFilme = filmesSalvos.some((filmesSalvos) => filmesSalvos.id === filme.id)

    if(hasFilme){
      toast.warn('Você já possui esse filme salvo');
      return;

    } 

   filmesSalvos.push(filme);
   localStorage.setItem('@primeflix', JSON.stringify(filmesSalvos));
    toast.success('Filme salvo com sucesso');
  }





  if(loading){
    return(
      <div className="loading">
        <h2>Carregando filmes...</h2>
      </div>
    )
  }


  return(
    <div className="filme-info">
     <h1>{filme.title}</h1>
     <img src={`https://image.tmdb.org/t/p/original/${filme.backdrop_path}`} alt={filme.title}></img>
     <h3>Sinopse</h3>
     <span>{filme.overview}</span>  

     <strong>Avaliação: {filme.vote_average}/10</strong>
   
      <div className="button">
        <button onClick={salvarfilme}>Salvar</button>
        <button>
          <a target="_blank" rel="noreferrer" href={`https://youtube.com/results?search_query=${filme.title} Trailer`}>Trailer</a>
        </button>
      </div>

    </div>
  )
}

 export default Filme;