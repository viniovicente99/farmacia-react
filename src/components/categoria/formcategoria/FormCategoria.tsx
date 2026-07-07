import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import type Categoria from "../../../models/Categoria";
import { useNavigate, useParams } from "react-router-dom";
import { atualizar, cadastrar, listar } from "../../../services/Service";
import { ToastAlerta } from "../../../utils/ToastAlerta";
import { ClipLoader } from "react-spinners";

function FormCategoria() {

    const navigate = useNavigate();

    const [categoria, setCategoria] = useState<Categoria>({} as Categoria);

    const [isLoading, setIsLoading] = useState(false);

    const { id } = useParams<{ id: string }>();

    async function buscarPorId(id: string) {
        try {
            await listar(`/categorias/${id}`, setCategoria);
        } catch (error: any) {
           if(error.toString().includes("500")) {                
                ToastAlerta('Erro interno, tente novamente mais tarde.', 'erro');
            }
        }
    }

    useEffect(() => {
        if (id !== undefined) {
            buscarPorId(id)
        }
    }, [id]);

    function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
        setCategoria({
            ...categoria,
            [e.target.name]: e.target.value
        })
    };

    function retornar() {
        navigate("/categorias");
    };

    async function gerarNovaCategoria(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setIsLoading(true)

        if (id !== undefined) {
            try {
                await atualizar(`/categorias`, categoria, setCategoria);
                ToastAlerta('A Categoria foi atualizada com sucesso!', 'sucesso');
            } catch (error: any) {
                if (error.toString().includes('500')) {
                    ToastAlerta('Erro interno, tente novamente mais tarde.', 'erro')
                }
            }
        } else {
            try {
                await cadastrar(`/categorias`, categoria, setCategoria);
                ToastAlerta('A Categoria foi cadastrada com sucesso!', 'sucesso')
            } catch (error: any) {
                if (error.toString().includes('500')) {
                    ToastAlerta('Erro interno, tente novamente mais tarde.', 'erro')
                }
            }
        }

        setIsLoading(false)
        retornar()
    };

    return (
        <div className="container flex flex-col items-center justify-center mx-auto">
            <h1 className="text-4xl text-center my-8">
                {id === undefined ? 'Cadastrar Categoria' : 'Editar Categoria'}
            </h1>

            <form className="w-1/2 flex flex-col gap-4" 
                  onSubmit={gerarNovaCategoria} >
                <div className="flex flex-col gap-2">
                    <label htmlFor="descricao">Nome da Categoria</label>
                    <input
                        type="text"
                        placeholder="Digite o nome da Categoria"
                        required
                        name='nome'
                        className="border-2 border-slate-700 rounded p-2 my-2"
                        value={categoria.nome}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
                    />

                    <label htmlFor="descricao">Descrição da Categoria</label>
                    <input
                        type="text"
                        placeholder="Digite a descrição da Categoria"
                        name='descricao'
                        className="border-2 border-slate-700 rounded p-2"
                        value={categoria.descricao}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
                    />
                </div>
                <button
                    className="rounded text-slate-100 bg-blue-500 cursor-pointer
                               hover:bg-blue-600 w-1/2 py-2 mx-auto flex justify-center"
                    type="submit">

                    { isLoading ? 
                            <ClipLoader 
                                color="#ffffff" 
                                size={24}
                            /> : 
                           <span>{id === undefined ? 'Cadastrar' : 'Atualizar'}</span>
                    }

                </button>
            </form>
        </div>
    )

};

export default FormCategoria;