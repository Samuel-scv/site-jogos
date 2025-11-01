import { useParams } from "react-router"
import Titulo from './components/Titulo'
import { useEffect, useState } from "react"
import './Comentarios.css'
import { Estrelas } from "./components/Estrelas"

function Comentarios() {
  const { jogoId } = useParams()
  const [jogo, setJogo] = useState({})

  useEffect(() => {
    async function getJogo() {
      const response = await fetch(`http://localhost:3000/jogos/${jogoId}`)
      const jogo2 = await response.json()
      setJogo(jogo2)
    }
    getJogo()
  }, [jogoId]) 

  const listaComentarios = []
  if (jogo.comentarios) {
    for (let i = 0; i < jogo.comentarios.length; i++) {
      listaComentarios.push(
        <tr key={jogo.comentarios[i] + i}>
          <td>{jogo.nomes[i]}</td>
          <td>{jogo.comentarios[i]}</td>
          <td><Estrelas num={jogo.notas[i]} /></td>
        </tr>
      )
    }
  }

  return (
    <>
      <Titulo />
      <h1>Comentários sobre o Jogo: {jogo.titulo}</h1>

      <div className="comentarios">
        <img src={jogo.imagem} alt="Capa do Jogo" />
        <div>
          <h2>Comentários e Avaliações dos Usuários</h2>

          <table>
            <thead>
              <tr>
                <th>Nome do Usuário</th>
                <th>Comentário sobre o jogo</th>
                <th>Nota</th>
              </tr>
            </thead>
            <tbody>
              {listaComentarios}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

export default Comentarios