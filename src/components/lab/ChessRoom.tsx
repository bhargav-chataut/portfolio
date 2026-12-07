import { useEffect, useRef, useState } from 'react'
import { Chess, type Square, type Move, type PieceSymbol } from './vendor/chess'
import './chess-room.css'

const glyph = { wp:'♙',wn:'♘',wb:'♗',wr:'♖',wq:'♕',wk:'♔',bp:'♟︎',bn:'♞',bb:'♝',br:'♜',bq:'♛',bk:'♚' }
const names = { p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king' }
const value: Record<PieceSymbol, number> = { p:1,n:3,b:3,r:5,q:9,k:0 }
const files = 'abcdefgh'
function botMove(game: Chess) {
  const moves = game.moves({ verbose:true })
  if (!moves.length) return
  const ranked = moves.map(move => {
    game.move(move)
    const mate = game.isCheckmate()
    const check = game.isCheck()
    const replies = game.moves({verbose:true})
    const threatened = Math.max(0, ...replies.filter(r => r.to === move.to && r.captured).map(r => value[r.captured!]))
    game.undo()
    const center = 3.5-Math.abs(files.indexOf(move.to[0])-3.5)
    const score = (mate ? 1000 : 0) + (move.captured ? value[move.captured]*3 : 0) + (move.promotion ? 20 : 0) + (check ? 1 : 0) - threatened*2 + center*.13 + Math.random()*.5
    return {move,score}
  }).sort((a,b)=>b.score-a.score)
  game.move(ranked[0].move)
}
export function ChessRoom() {
  const game = useRef(new Chess()).current
  const [version, setVersion] = useState(0)
  const [selected, setSelected] = useState<Square | null>(null)
  const [promotion, setPromotion] = useState<Move[]>([])
  const [opponent, setOpponent] = useState<'bot'|'local'>('bot')
  const [last, setLast] = useState<Move | null>(null)
  const ended = game.isGameOver()
  const thinking = opponent === 'bot' && game.turn() === 'b' && !ended
  const legal = selected ? game.moves({square:selected, verbose:true}) : []
  const refresh = () => setVersion(v=>v+1)
  useEffect(() => {
    if (!thinking) return
    const timer = window.setTimeout(() => {
      botMove(game)
      setLast(game.history({verbose:true}).at(-1) || null)
      setVersion(v=>v+1)
    }, 360)
    return () => window.clearTimeout(timer)
  }, [game, thinking, version])
  function play(move: Move) {
    const made = game.move(move)
    setLast(made)
    setSelected(null)
    setPromotion([])
    refresh()
  }
  function choose(square: Square) {
    if (thinking || ended || promotion.length) return
    const moves = legal.filter(m=>m.to===square)
    if (moves.length > 1) { setPromotion(moves); return }
    if (moves.length === 1) { play(moves[0]); return }
    const piece = game.get(square)
    setSelected(piece?.color === game.turn() && selected !== square ? square : null)
  }
  function reset() {
    game.reset(); setSelected(null); setPromotion([]); setLast(null); refresh()
  }
  function undo() {
    if (!game.history().length) return
    game.undo()
    if (opponent === 'bot' && game.turn() === 'b') game.undo()
    setSelected(null); setPromotion([])
    setLast(game.history({verbose:true}).at(-1)||null); refresh()
  }
  const status = game.isCheckmate() ? `Checkmate. ${game.turn()==='w'?'Black':'White'} wins.` :
    game.isDraw() ? 'Draw.' : thinking ? 'The house is thinking…' :
    `${game.turn()==='w'?'White':'Black'} to move${game.isCheck()?' · Check!':''}`
  return (
    <section className="chess-room" aria-label="Chess room">
      <div className="chess-stage">
        <div className="chess-board" aria-label="Chessboard">
          {game.board().flatMap((rank,r)=>rank.map((piece,c)=>{
            const square = (files[c]+(8-r)) as Square
            const target = legal.some(m=>m.to===square)
            const active = selected===square
            const moved = last?.from===square || last?.to===square
            return <button type="button" key={square}
              className={`chess-square ${(r+c)%2?'dark-square':'light-square'}${active?' selected':''}${target?' legal-square':''}${moved?' last-square':''}`}
              onClick={()=>choose(square)} aria-label={`${square}${piece?', '+(piece.color==='w'?'white ':'black ')+names[piece.type]:', empty'}${target?', legal move':''}`}
              aria-pressed={active}>
              {c===0 && <span className="rank-label">{8-r}</span>}
              {r===7 && <span className="file-label">{files[c]}</span>}
              {piece && <span className={`chess-piece piece-${piece.color}`} key={`${piece.color}${piece.type}-${square}`}>{glyph[`${piece.color}${piece.type}` as keyof typeof glyph]}</span>}
              {target && <span className={`legal-mark${piece?' capture-mark':''}`} />}
            </button>
          }))}
        </div>
        {promotion.length>0 && <div className="promotion-picker" role="group" aria-label="Choose promotion">
          <span>Choose your promotion</span>
          {promotion.map(m=><button key={m.promotion} onClick={()=>play(m)}>{m.promotion && names[m.promotion]}</button>)}
          <button onClick={()=>setPromotion([])}>Cancel</button>
        </div>}
      </div>
      <aside className="chess-sidebar">
        <span className="chess-kicker">01 / The chess room</span>
        <h3>Your move.</h3>
        <p>Challenge the house, or hand the screen to a friend. A small detour from the serious stuff.</p>
        <div className="chess-opponent" aria-label="Opponent">
          <button aria-pressed={opponent==='bot'} onClick={()=>{setOpponent('bot');reset()}}>Play the house</button>
          <button aria-pressed={opponent==='local'} onClick={()=>{setOpponent('local');reset()}}>Two players</button>
        </div>
        <p className="chess-status" role="status">{status}</p>
        <div className="chess-actions"><button onClick={undo} disabled={!game.history().length}>Undo</button><button onClick={reset}>New game ↻</button></div>
        <div className="chess-history" aria-label="Move history">{game.history().map((m,i)=><span key={i}>{i%2===0?`${i/2+1}. `:''}{m}</span>)}</div>
        <p className="chess-footnote">The house uses a lightweight tactical heuristic, not Stockfish. The chess rules are handled by chess.js.</p>
      </aside>
    </section>
  )
}
