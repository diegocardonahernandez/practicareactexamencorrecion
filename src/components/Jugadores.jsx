import React, { Component } from 'react'
import axios from 'axios'

export default class Jugadores extends Component {

    state = {
        jugadores: []
    }

    loadJugadores = () => {
        console.log("Verificando tipo de busqueda")
        if (this.props.tipoBusqueda == "pornombre") {
            console.log("Busqueda por nombre detectada")
            let request = "https://apiapuestas.azurewebsites.net/api/Jugadores/BuscarJugadores/" + this.props.nombre
            axios.get(request).then(response => {
                console.log("Jugadores por nombre recibidos")
                this.setState({
                    jugadores: response.data
                })
            })
        } else if (this.props.tipoBusqueda == "porequipo") {
            console.log("Busqueda por equipo detectada")
            let request = "https://apiapuestas.azurewebsites.net/api/Jugadores/JugadoresEquipos/" + this.props.id
            axios.get(request).then(response => {
                console.log("Jugadores por equipo recibidos")
                this.setState({
                    jugadores: response.data
                })
            })
        }
    }

    componentDidMount = () => {
        this.loadJugadores()
    }

    componentDidUpdate = (oldProps) => {
        if(oldProps.nombre != this.props.nombre){
            this.loadJugadores()
        }else if(oldProps.id != this.props.id){
            this.loadJugadores()
        }
    }

    render() {
        return (
            <div>
                <h1 style={{ color: "green", textAlign: "center", padding: "2em" }}>JUGADORES COMPONENT</h1>

                <div style={{ padding: "0.2em", width: "50", display: "flex", justifyContent: "center" }}>
                    <table className='table table-bordered'>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>NOMBRE</th>
                                <th>POSICIÓN</th>
                                <th>FECHA DE NACIMIENTO</th>
                                <th>PAIS</th>
                                <th>ID EQUIPO</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                this.state.jugadores.map((player, index) => {
                                    return (
                                        <tr key={index}>
                                            <td>{player.idJugador}</td>
                                            <td>{player.nombre}</td>
                                            <td>{player.posicion}</td>
                                            <td>{player.fechaNacimiento}</td>
                                            <td>{player.pais}</td>
                                            <td>{player.idEquipo}</td>
                                        </tr>
                                    )
                                })
                            }
                        </tbody>
                    </table>
                </div>

            </div>
        )
    }
}
