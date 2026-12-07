import axios from "axios";
import { useEffect, useState } from "react";
import { Chamado } from "../../models/Chamado";

function ListarChamados() {

    const [chamados, setChamados] = useState<Chamado[]>([]);

    useEffect(() => {
        listarChamadosAPI();
    }, [])

    async function listarChamadosAPI() {
        try {
            const resposta = await axios.get<Chamado[]>("http://localhost:5000/api/chamado/listar");
            setChamados(resposta.data);
        } catch (error) {
            console.log(error);
            setChamados([]);
        }
    }

    async function alterarStatusAPI(id: number) {
        try {
            await axios.patch(`http://localhost:5000/api/chamado/alterar/${id}`);
            listarChamadosAPI();
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div>
            <h1>Listar Chamados</h1>
            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Descrição</th>
                        <th>Criado Em</th>
                        <th>Status</th>
                        <th>Alterar</th>
                    </tr>
                </thead>
                <tbody>
                    {chamados.map((chamado) => (
                        <tr key={chamado.id}>
                            <td>{chamado.id}</td>
                            <td>{chamado.descricao}</td>
                            <td>{chamado.criadoEm}</td>
                            <td>{chamado.status}</td>
                            <td>
                                <button onClick={() => alterarStatusAPI(chamado.id!)}>
                                    Avançar status
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ListarChamados;