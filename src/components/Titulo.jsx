import { Link } from 'react-router-dom' 
import './Titulo.css'

export default function Titulo() {
  return (
    <>
      <header>
        <img src="/logo.png" alt="Jogos" />
        <div>
          <h1>Controle de Jogos da Família Silva</h1>
          <h2>Sugestões e Avaliações de Jogos da Família Silva</h2>
        </div>
      </header>
      <nav>
        <Link to="/" className='links'>Home</Link>&nbsp;&nbsp;
        <Link to="/adicionar" className='links'>Adicionar</Link>&nbsp;&nbsp;
        <Link to="/pesquisa" className='links'>Pesquisa</Link>&nbsp;&nbsp;
      </nav>
    </>
  )
}