import Stopwatch from "./Stopwatch";
import './StopwatchList.css'

function StopwatchList() {
   /*
    Fazer com que pegue de um BD simples e permitir adicionar disciplinas via interface
   */
   const namesList:Array<string> = ["Noções de Informática", "Português", "Direito Processual Civil", "Direito Processual Penal", "Direito Administrativo"];
    return(
    <div className="stopwatch-list-container">
        <ul>
            {namesList.map((name, index) => (
                <li key={index}>
                  <Stopwatch name={name} />
                </li>
            ))}
        </ul>
    </div>
   ) 
}
export default StopwatchList