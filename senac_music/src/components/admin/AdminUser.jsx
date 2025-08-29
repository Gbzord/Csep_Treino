import { useState, useEffect } from 'react';
import axios from 'axios';

export default function AdminUser() {

    //Info Usuario
    const [email, setEmail] = useState("");
    const [confEmail, setconfEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [confSenha, setconfSenha] = useState("");
    const [nome, setNome] = useState("");
    const [cpf, setCpf] = useState("");
    const [funcaoSelecionada, setfuncaoSelecionada] = useState("Vendedor");

    //Erro e Enviar
    const [usuarios, setUsuarios] = useState([]);
    const [erros, setErros] = useState({});
    const [podeEnviar, setpodeEnviar] = useState(false);

    //useEffect Principal

    useEffect(() => {

        const emailValido = email.include("@") && email.include(".");
        const emailsIguais = email === confEmail;
        const senhaValida = senha.length >= 6;
        const senhasIguais = senha === confSenha;
        const cpfValido = cpf.length === 11;

        setErros({
            email:
                emailValido && emailsIguais ? "" : "Email inválidos ou diferentes",
            senha:
                senhaValida && senhasIguais ? "" : "Senha Inválida ou diferentes"
        })

        setpodeEnviar(
            emailValido && emailsIguais && senhaValida & senhasIguais && cpfValido
        )

    }, email, confEmail, senha, confSenha);

    //hanldeSubmit
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("/api/usuarios", {
                nome: nome,
                cpf: cpf,
                email: email,
                senha: senha,
                perfil: funcaoSelecionada,
            });
            if (response === 201) {
                alert("Cadastro realizado com sucesso!")
            } else {
                alert("Erro ao cadastrar, tente outra forma")
            }
        } catch (error) {
            alert("Erro ao conectar com o servidor")
        }

    }

    async function carregarUsuarios() {
        const res = await fetch("/api/usuarios");
        const json = await res.json();
        setUsuarios(json || []);
        console.log(usuarios);
    }

    useEffect(() => {
        carregarUsuarios();
    }, []);

    async function deletarUsuario(id) {
        await fetch(`/api/usuarios?${id}`, { method: "DELETE" });
        carregarUsuarios();
    }

    return (
        <div id="crud-user" className='min-h-screen bg-gray-100 flex items-center justify-center px-4 mt-5'>
            <div className='w-full max-w-2xl bg-white p-8 rounded-lg shadow-md'>
                <h1 className='text-3xl font-bold text-center mb-6'>
                    Gerenciar Usuários
                </h1>

                <form onSubmit={handleSubmit} noValidate className='space-y-4 mb-8'>
                    <div className='mb-4'>
                        {""}
                        <label className='block mb-1 text-gray-700 font-medium'>
                            Nome Completo:
                        </label>{""}
                        <input
                            type='text'
                            className='w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            required></input>
                    </div>


                    <div className='mb-4'>
                        {""}
                        <label className='block mb-1 text-gray-700 font-medium'>
                            CPF:
                        </label>{""}
                        <input
                            type='text'
                            className='w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                            value={cpf}
                            onChange={(e) => setCpf(e.target.value)}
                            required></input>
                    </div>


                    <div className='mb-4'>
                        {""}
                        <label className='block mb-1 text-gray-700 font-medium'>
                            Email:
                        </label>{""}
                        <input
                            type='email'
                            className='w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required></input>
                    </div>


                    <div className='mb-4'>
                        {""}
                        <label className='block mb-1 text-gray-700 font-medium'>
                            Confirmar Email:
                        </label>{""}
                        <input
                            type='email'
                            className='w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                            value={email}
                            onChange={(e) => setconfEmail(e.target.value)}
                            required></input>
                        {erros.email && (
                            <span className='text-red-500 text-sm'>{erros.email}</span>
                        )};
                    </div>


                    <div className='mb-4'>
                        {""}
                        <label className='block mb-1 text-gray-700 font-medium'>
                            Senha:
                        </label>{""}
                        <input
                            type='password'
                            className='w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            required></input>
                    </div>


                    <div className='mb-4'>
                        {""}
                        <label className='block mb-1 text-gray-700 font-medium'>
                            Confirmar Senha:
                        </label>{""}
                        <input
                            type='password'
                            className='w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                            value={senha}
                            onChange={(e) => setconfSenha(e.target.value)}
                            required></input>

                        {erros.senha && (
                            <span className='text-red-500 text-sm'>{erros.senha}</span>
                        )};
                    </div>


                    <div className='mb-4'>
                        {""}
                        <label className='block mb-1 text-gray-700 font-medium'>
                            Escolha o seu perfil::
                        </label>{""}
                        <select
                            name='funcao'
                            id='funcao'
                            className='w-full px-4 py-2 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 '
                            value={funcaoSelecionada}
                            onChange={(e) => {
                                setfuncaoSelecionada(e.target.value);
                                setErros((prev) => ({ ...prev, funcao: " " }));
                            }}>
                            <option value="Administrador">Administrador</option>
                            <option value="Validador">Vendedor</option>
                            <option value="Vendedor">Vendedor</option>
                        </select>

                        {erros.funcao && (
                            <span className='text-red-500 text-sm'>{erros.funcao}</span>
                        )};
                    </div>

                    <button
                        type="submit"
                        className='w-full hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md transition duration-200'
                        disabled={!podeEnviar}>

                        Cadastrar Usuário
                    </button>
                </form>
                <h3 className='text-xl font-semibold text-gray-800 mb-4'>
                    Usuários Existentes
                </h3>

                <ul className='space-y-3'>
                    {usuarios.map((user) => (
                        <li key={user.id_usuario}
                            className='flex justify-between items-center border p-4 rounded-md bg-gray-50 shadow-sm'>
                            <div>
                                <p className='font-medium text-gray-900'> {user.nome}</p>
                                <p className='text-sm text-gray-600'> CPF: {user.cpf} | Email: {user.email} | Perfil: {user.perfil}</p>
                            </div>

                            <button Onclick={() => deletarUsuario(user.id_usuario)}
                                className='hover:bg-red-600 text-white px-3 py-1 rounded-md transition duration-200'>

                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}