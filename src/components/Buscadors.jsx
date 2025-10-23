import React, { Component } from 'react'
import axios from 'axios'
import Jugadores from './Jugadores'

export default class Buscadors extends Component {

    cajaNombre = React.createRef()
    cajaEquipo = React.createRef()

    state = {
        equipos: [],
        tipoBusqueda: "",
        jugadoresEquiposBuscar: 0,
        jugadoresNombreBuscar: ""
    }

    loadEquipos = () => {
        console.log("Accediendo a los equipos...")
        let request = "https://apiapuestas.azurewebsites.net/api/Equipos"
        axios.get(request).then(response=>{
            console.log("Equipos recibidos")
            this.setState({
                equipos: response.data
            })
        })
    }

    componentDidMount = () =>{
        this.loadEquipos()
    }

    sendNombre = () => {
        this.setState({
            tipoBusqueda: "pornombre",
            jugadoresNombreBuscar: this.cajaNombre.current.value
        })
    }

    sendEquipo = () => {
        this.setState({
            tipoBusqueda: "porequipo",
            jugadoresEquiposBuscar: this.cajaEquipo.current.value
        })
    }

  render() {
    return (
      <div>
        <h1 style={{color: "blue", textAlign: "center"}}>BUSCADOR DE JUGADORES</h1>

            <div style={{width: "100%", display: "flex" , justifyContent: "center"}}>
                <label>Nombre de Jugador: </label>
                <input type="text" ref={this.cajaNombre} />
                <button onClick={this.sendNombre}>Buscar Jugadores Nombre</button>
            </div>

            <hr />

            <div style={{width: "100%", display: "flex" , justifyContent: "center"}}>
                <label>Seleccione Equipo</label>
                <select ref={this.cajaEquipo}>
                    {
                        this.state.equipos.map((team,index)=>{
                            return(
                                <option key={index} value={team.idEquipo}>{team.nombre}</option>
                            )
                        })
                    }
                </select>
                <button onClick={this.sendEquipo}>Buscar Jugadores equipo</button>
            </div>

            {
                this.state.tipoBusqueda == "pornombre" &&
                <Jugadores tipoBusqueda={this.state.tipoBusqueda} nombre={this.state.jugadoresNombreBuscar}/>
            }

             {
                this.state.tipoBusqueda == "porequipo" &&
                <Jugadores tipoBusqueda={this.state.tipoBusqueda} id={this.state.jugadoresEquiposBuscar}/>
            }

      </div>
    )
  }
}
