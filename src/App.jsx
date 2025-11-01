import { useEffect, useState } from 'react'
import './App.css'
import Titulo from './components/Titulo'
import CardJogo from './components/CardJogo' 

function App() {
  const [jogos, setJogos] = useState([])

  useEffect(() => {
    async function buscarJogos() {
      try {
        const resposta = await fetch("http://localhost:3000/jogos")
        if (!resposta.ok) throw new Error("Erro ao consultar os jogos")
        const dados = await resposta.json()
        setJogos(dados.reverse())
      } catch (erro) {
        console.log("Erro: ", erro.message)
      }
    }
    buscarJogos()
  }, [])

  const listaJogos = jogos.map(jogo => (
    <CardJogo key={jogo.id} jogo={jogo} setJogos={setJogos} />
  ))

  return (
    <>
      <Titulo />
      <h1 style={{ 'margin-top': 0 }}>Lista de Jogos Cadastrados</h1>
      <section className='grid-jogos'>
        {listaJogos}
      </section>
    </>
  )
}

export default App