import Swal from 'sweetalert2'
import './CardJogo.css'
import withReactContent from "sweetalert2-react-content"
import { useForm } from "react-hook-form"
import { Estrelas } from './Estrelas'
import { Link } from 'react-router-dom'

const MySwal = withReactContent(Swal)

function CardJogo({ jogo, setJogos }) { 
  const { register, handleSubmit, reset } = useForm()

  async function enviarComentario(data) {
    const { nome, comentario, nota } = data

    const jogoAlterado = {
      ...jogo,
      nomes: [...jogo.nomes, nome],
      comentarios: [...jogo.comentarios, comentario],
      notas: [...jogo.notas, Number(nota)]
    }

    try {
      const resposta = await fetch(`http://localhost:3000/jogos/${jogo.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(jogoAlterado),
      })
      if (!resposta.ok) throw new Error("Erro ao incluir avaliação do jogo...")

      Swal.fire({
        position: "top-end",
        icon: "success",
        title: `<span style="font-family: 'Arial'">Ok! Avaliação cadastrada com sucesso</span>`,
        showConfirmButton: false,
        timer: 2000,
      })

      if (setJogos) {
        const respostaLista = await fetch("http://localhost:3000/jogos")
        const dados = await respostaLista.json()
        setJogos(dados.reverse())
      }
    } catch (erro) {
      console.error("Erro: " + erro.message)
    }
    reset()    
  }

  function avaliarJogo() {
    MySwal.fire({
      title: <span style={{ fontFamily: "Arial" }}>Avaliação: {jogo.titulo}</span>,
      html: (
        <form onSubmit={handleSubmit(enviarComentario)}
          style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
        >
          <input type="text" placeholder="Seu nome"
            className="swal2-input" style={{ width: 300 }}
            required
            {...register("nome")}
          />
          <input type="text" placeholder="Comentário"
            className="swal2-input" style={{ width: 300 }}
            required
            {...register("comentario")}
          />
          <input type="number" placeholder="Nota (1 a 5)"
            className="swal2-input" style={{ width: 300 }}
            min="1" max="5" required
            {...register("nota")}
          />
          <button type="submit" className="swal2-confirm swal2-styled" style={{ marginTop: "20px" }}>
            Enviar
          </button>
        </form>
      ),
      showConfirmButton: false,
    })
  }

  function calculaMedia() {
    let soma = 0
    for (const nota of jogo.notas) {
      soma = soma + nota
    }
    return soma / jogo.notas.length
  }

  return (
    <div className='cards'>
      <img src={jogo.imagem} alt="Capa do Jogo" />
      <div>
        <h3>{jogo.titulo}</h3>
        <h4>{jogo.genero} - {jogo.duracao} horas.</h4>
        <h4>Ano de Lançamento: {jogo.ano}</h4>
        <p className="p-sinopse">{jogo.sinopse}</p>
        {jogo.notas.length == 0 ?
          <img src="./new.png" alt="Novo" className="new" />
          :
          <div className='estrelas-link'>
            <Estrelas num={calculaMedia()} />
            <Link to={`comentarios/${jogo.id}`}>Comentários</Link>
          </div>
        }
        <button className='btn-avaliar' onClick={avaliarJogo}>Avaliar</button>
      </div>
    </div>
  )
}

export default CardJogo