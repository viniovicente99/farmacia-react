import { useEffect, useState } from "react";
import type Categoria from "../../../models/Categoria";
import { listar } from "../../../services/Service";
import { ToastAlerta } from "../../../utils/ToastAlerta";
import { SyncLoader } from "react-spinners";
import CardCategoria from "../cardcategoria/CardCategoria";

function ListarCategorias() {

    const [isLoading, setIsLoading] = useState(false);

    const [categorias, setCategorias] = useState<Categoria[]>([]);

    useEffect(() => {
        buscarCategorias();    
    }, [categorias.length]);

    async function buscarCategorias() {
        try {

            setIsLoading(true);

            await listar("/categorias", setCategorias);

        } catch (error: any) {

            if(error.toString().includes("500")) {
                ToastAlerta('Erro interno, tente novamente mais tarde.', 'erro')
            }

        } finally {

            setIsLoading(false);

        }
    };

    return (
        <>
            {isLoading && (
                <div className="flex justify-center w-full my-8">
                    <SyncLoader
                        color="#312e81"
                        size={32}
                    />                       
                </div>
            )}

            <div className="flex justify-center w-full my-4">
                <div className="container flex flex-col">

                    {!isLoading && categorias.length === 0 && (
                        <span className="text-3xl text-center my-8">
                            Nenhuma categoria foi encontrada!
                        </span>                        
                    )}

                    <div className="grid gird-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-4">

                        { categorias.map((categoria) => (
                           <CardCategoria key={categoria.id} categoria={categoria}/>
                        ))}

                    </div>
                </div>
            </div>
        </>
    )
};

export default ListarCategorias;