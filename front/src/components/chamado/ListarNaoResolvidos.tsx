import axios from "axios";
import { useEffect, useState } from "react";
import { Chamado } from "../../models/Chamado";

function ListarNaoResolvidos() {

    const [chamados, setChamados] = useState<Chamado[]>([]);

    useEffect(() => {
        listarChamadosAPI();
    }, [])

    async function listarChamadosAPI() {
        try {
            const resposta = await axios.get<Chamado[]>("http://localhost:5000/api/chamado/naoresolvidos");
            setChamados(resposta.data);
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div>
            <h1>Chamados Não Resolvidos</h1>
            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Descrição</th>
                        <th>Criado Em</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {chamados.map((chamado) => (
                        <tr key={chamado.id}>
                            <td>{chamado.id}</td>
                            <td>{chamado.descricao}</td>
                            <td>{chamado.criadoEm}</td>
                            <td>{chamado.status}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ListarNaoResolvidos;