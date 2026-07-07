
function Footer() {

    let data = new Date().getFullYear()

    return (
        <div className="flex justify-center bg-gradient-to-r from-gray-200 to-gray-300">
            <div className="container flex flex-col items-center py-4">
                <p className="text-xl font-bold">
                        Farmais Vinicius Vicente | Copyright: {data}
                </p>

                <p className="text-lg">
                    Acesse as redes sociais
                </p>

                <div className="flex gap-2">

                    <a
                    className="cursor-pointer hover:underline hover:font-bold"
                    target="about_blank" href="https://www.linkedin.com/in/viniciusvicentedev">
                        Linkedin
                    </a>

                    <a
                    className="cursor-pointer hover:underline hover:font-bold"
                    target="about_blank" href="https://github.com/viniovicente99">
                        Github
                    </a>                        
                        
                </div>
            </div>
        </div>
    )
};

export default Footer;