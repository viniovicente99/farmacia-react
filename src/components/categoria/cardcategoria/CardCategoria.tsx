import { Link } from "react-router-dom";
import type Categoria from "../../../models/Categoria";

interface CardCategoriaProps {
    categoria: Categoria;
};

function CardCategoria ( { categoria }: CardCategoriaProps ) {

    return (
        <div className="rounded-lg border border-slate-200 shadow-sm overflow-hidden">
            <header className="bg-gray-300 px-5 py-3 text-lg font-semibold">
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

            <div className="flex border-t border-slate-200 cursor-pointer">
                <Link
                    to={`/categorias/editar/${categoria.id}`}
                    className="flex-1 bg-blue-500 py-3 text-center text-white transition hover:bg-blue-600"
                >
                    Editar
                </Link>

                <Link
                    to={`/categorias/deletar/${categoria.id}`}
                    className="flex-1 bg-red-500 py-3 text-center text-white transition hover:bg-red-600"
                >
                    Deletar
                </Link>
            </div>
        </div>
    )
};

export default CardCategoria;