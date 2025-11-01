import { useForm } from "react-hook-form"
import './Adicionar.css'
import Titulo from './components/Titulo'
import { useEffect } from "react"

function Adicionar() {
  const { register, handleSubmit, reset, setFocus } = useForm()

  async function cadastraJogo(data) {
    const titulo = data.titulo
    const genero = data.genero
    const ano = data.ano
    const plataforma = data.plataforma
    const duracao = data.duracao
    const sinopse = data.sinopse
    const imagem = data.imagem

    try {
      const resposta = await fetch("http://localhost:3000/jogos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          titulo, genero, ano, plataforma, duracao, sinopse, imagem,
          nomes: [], comentarios: [], notas: []
        })
      })
      if (!resposta.ok) throw new Error("Erro ao incluir o jogo")
      const novoJogo = await resposta.json()
      alert(`Ok! Jogo cadastrado com o código: ${novoJogo.id}`)
    } catch (erro) {
      console.log(`Erro: ${erro.message}`)
    }
    reset()
  }

  useEffect(() => {
    setFocus("titulo")
  }, [])

  return (
    <>
      <Titulo />
      <div className='margem-esq'>
        <h1 style={{ 'margin-top': 0 }}>Adicionar Jogo</h1>
        <form onSubmit={handleSubmit(cadastraJogo)}>
          <p>
            <label htmlFor="titulo">Título do Jogo:</label>
            <input type="text" id="titulo" required
              className='campos larguraG'
              {...register("titulo")} />
          </p>
          <div className='duas-colunas'>
            <p>
              <label htmlFor="genero">Gênero:</label>
              <input type="text" id="genero" required
                className='campos larguraM'
                {...register("genero")} />
            </p>
            <p>
              <label htmlFor="ano" className='margem-esq'>Ano de Lanç.:</label>
              <input type="number" id="ano" required
                className='campos larguraP margem-esq'
                {...register("ano")} />
            </p>
          </div>
          <div className='duas-colunas'>
            <p>
              <label htmlFor="plataforma">Plataforma:</label>
              <input type="text" id="plataforma" required
                className='campos larguraM'
                {...register("plataforma")} />
            </p>
            <p>
              <label htmlFor="duracao" className='margem-esq'>Duração (horas):</label>
              <input type="number" id="duracao" required
                className='campos larguraP margem-esq'
                {...register("duracao")} />
            </p>
          </div>
          <p>
            <label htmlFor="sinopse">Sinopse:</label>
            <textarea id="sinopse" required rows={3}
              className='campos larguraG'
              {...register("sinopse")}></textarea>
          </p>
          <p>
            <label htmlFor="imagem">URL da Capa do Jogo:</label>
            <input type="url" id="imagem" required
              className='campos larguraG'
              {...register("imagem")} />
          </p>
          <input type="submit" value="Cadastrar" className='btn submit' />
          <input type="reset" value="Limpar" className='btn reset margem-esq' />
        </form>
      </div>
    </>
  )
}

// Alterado: Export default
export default Adicionar