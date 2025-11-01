import { useForm } from "react-hook-form"
import './Pesquisa.css'
import Titulo from './components/Titulo'
import { useState } from "react"
import CardJogo from "./components/CardJogo"

function Pesquisa() {
  const { register, handleSubmit } = useForm()
  const [jogos, setJogos] = useState([])

  async function pesquisaJogos(data) {
    try {
      const resposta = await fetch("http://localhost:3000/jogos")
      if (!resposta.ok) throw new Error("Erro ao consultar os jogos")
      const dados = await resposta.json()
      
      const dados2 = dados.filter(jogo => (
        jogo.titulo.toUpperCase().includes(data.pesquisa.toUpperCase()) ||
        jogo.genero.toUpperCase().includes(data.pesquisa.toUpperCase())
      ))

      if (dados2.length == 0) {
        alert("Não há jogos com a palavra-chave no título ou gênero")
      } else {
        setJogos(dados2)
      }
    } catch (erro) {
      console.log("Erro: ", erro.message)
    }
  }

  const listaJogos = jogos.map(jogo => (
    <CardJogo key={jogo.id} jogo={jogo} /> 
  ))

  return (
    <>
      <Titulo />
      <h1 style={{ 'margin-top': 0 }}>Pesquisa de Jogos</h1>
      <form className='form-pesquisa'
        onSubmit={handleSubmit(pesquisaJogos)}>
        <input type="text" className='campo-pesquisa' required
          placeholder="Palavra chave do título ou gênero"
          {...register("pesquisa")} />
        <input type="submit" value="Pesquisar"
          className='btn-pesquisa' />
      </form>

      <section className='grid-jogos'>
        {listaJogos}
      </section>
    </>
  )
}

export default Pesquisa