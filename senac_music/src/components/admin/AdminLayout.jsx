import Link from 'next/link';

export default function AdminLayout({children}){
    return(
        <div id="#crud-eventos" className='flex min-h-screen'>
            <aside className='w-56 bg-gray-900 text-white p-4 verde_ocupacao_fundo'>
                <img className="mb-5 py-8 px-9' text-3xl text-center text-gray-800 font-semibold mb-6" src="/login/login_image.png"  alt="logo_painel_web_engrenagem"></img>
                <h1 id="fontaside" className='text-3xl text-center text-gray-800 font-semibold mb-6'> Sistema Senac Hall </h1>
                <nav>
                    <ul className='list-none p-0 text-center space-y-3'>
                        <li className='text-gray-800'>
                            <Link href="crud-usuarios">Usuarios</Link>
                        </li>
                        <hr></hr>
                        <li className='text-gray-800'>
                            <Link href="crud-eventos">Eventos</Link>
                        </li>
                        <hr></hr>
                        <li className='text-gray-800'>
                            <Link href="crud-clientes">Clientes</Link>
                        </li>
                        <hr></hr>
                        <li className='text-gray-800'>
                            <Link href="crud-setores">Setores</Link>
                        </li>
                        <hr></hr>
                        <li className='text-gray-800'>
                            <Link href="crud-ingresso">Ingressos</Link>
                        </li>
                        <hr></hr>
                        <li className='text-gray-800'>
                            <Link href="crud-clientes">Dashboard</Link>
                        </li>
                        <hr></hr>
                        
                    </ul>
                </nav>
            </aside>
            {/* CONTEÚDO PRINCIPAL */}
            <main className='flex-1 p-8 bg-gray-100'>{children}</main>
        </div>
    )
}