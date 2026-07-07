import { Link } from "react-router-dom";

export function Navbar() {
    return (
        <div className='w-full flex justify-center py-4
    bg-gradient-to-r from-gray-100 to-gray-300'>
            
            <div className="container flex justify-between text-lg mx-8">
                <Link to='/' className="text-2xl font-bold">Farmais</Link>

                <div className='flex gap-4'>
                    <Link to='/categorias'
                    className='hover:underline cursor-pointer'>Categorias</Link>
                    <Link to='/categorias/cadastrar'
                    className='hover:underline cursor-pointer'>Cadastrar Categoria</Link>
                    <Link to='/'
                    className='hover:underline cursor-pointer'>Produtos</Link>
                    <Link to='/'
                    className='hover:underline cursor-pointer'>Cadastrar Produtos</Link>
                </div>
            </div>
        </div>
    ) 
};

export default Navbar;