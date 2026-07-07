import { useNavigate, useParams } from "react-router-dom";
import type Categoria from "../../../models/Categoria";
import { useEffect, useState } from "react";
import { deletar, listar } from "../../../services/Service";
import { ToastAlerta } from "../../../utils/ToastAlerta";
import { ClipLoader } from "react-spinners";

function DeletarCategoria() {

    const navigate = useNavigate();

    const [categoria, setCategoria] = useState<Categoria>({} as Categoria);

    const [isLoading, setIsLoading] = useState(false);

    const { id } = useParams<{ id: string }>();

    async function buscarPorId(id: string) {
        try {
            await listar(`/categorias/${id}`, setCategoria);
        } catch (error: any) {
            if (error.toString().includes('500')) {
               ToastAlerta('Erro interno, tente novamente mais tarde.', 'erro');
            }
        }
    };

    useEffect(() => {
        if (id !== undefined) {
            buscarPorId(id)
        }
    }, [id]);

    async function deletarCategoria() {
        setIsLoading(true);

        try {
            await deletar(`/categorias/${id}`);
            ToastAlerta('Categoria deletada com sucesso', 'sucesso');

        } catch (error: any) {
           if (error.toString().includes('500')) {
                ToastAlerta('Erro interno, tente novamente mais tarde.', 'erro');
            }
        }

        setIsLoading(false);
        retornar();
    };

    function retornar() {
        navigate("/categorias");
    };

    return (
                <div className="container mx-auto max-w-md px-4">
                <h1 className="text-3xl font-bold text-center my-6">
                    Deletar Categoria
                </h1>

                <p className="text-center text-slate-600 mb-6">
                    Você tem certeza de que deseja apagar a categoria abaixo?
                </p>

                <div className="rounded-lg border border-slate-200 shadow-sm overflow-hidden bg-white">
                    <header className="bg-indigo-700 px-5 py-3 text-lg font-semibold text-white">
                        Categoria
                    </header>

                    <div className="p-5 space-y-3">
                        <h2 className="text-xl font-semibold text-slate-800">
                            {categoria.nome}
                        </h2>

                        <p className="text-slate-600">
                            {categoria.descricao}
                        </p>
                    </div>

                    <div className="flex border-t border-slate-200">
                        <button
                            className="flex-1 bg-slate-500 hover:bg-slate-600 text-white py-3 transition cursor-pointer"
                            onClick={retornar}
                        >
                            Não
                        </button>

                        <button
                            className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 flex items-center justify-center transition cursor-pointer"
                            onClick={deletarCategoria}
                        >
                            {isLoading ? (
                                <ClipLoader
                                    color="#ffffff"
                                    size={24}
                                />
                            ) : (
                                <span>Sim</span>
                            )}
                        </button>
                    </div>
                </div>
            </div>
    )
};

export default DeletarCategoria;