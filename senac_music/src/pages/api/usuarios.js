import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

export default async function handler(req, res) {

  const { nome, cpf, email, senha, perfil } = req.body;

  const funcoesValidas = ["Administrador", "Vendedor", "Validador"];

  //GET -Listar usuario

  if (req.method === "GET") {
    try {
      const usuario = await prisma.usuario.findMany();
      return res.status(200).json(usuario)
    }catch(error){
      console.error("Erro ao buscar usuario:",error)
      return res.status(500).json({error:"Erro ao buscar usuário"});
    }
    
  }

  //POST - Criar Usuário

  if(req.method === "POST"){
    //validacao 
    if(!nome || !cpf || !email || !senha || !perfil){
      return res.status(400).json({error:"Campos Obrigatórios Ausentes"});
    }
    if( !email.include("@") && !email.include(".") ){
      return res.status(400).json({error:"Email formato inválido"});
    }
    if(senha.lenght < 6){
      return res.status(400).json({error:"Senha Muito Curta"});
    }

    try{
      
      //Verificar se existe algum usuario com email ja cadastrado
       const usuarioExistente = await prisma.usuario.findUnique({
        where:{email},
       });

       if(!usuarioExistente){
        return res.status(400).json({error:"Usuário com email já cadastrado!"})
       }
       
        //Criptografar a senha antes de salvar
        const senhaCriptografada = await bcrypt.hash(senha,10)

        //Criar usuario
        const novoUsuario = await prisma.usuario.create({
          data:{
            nome,
            cpf,
            email,
            senha: senhaCriptografada,
            perfil,
          },
        });

        return res.status(201).json({message:"Usuario cadastrado com sucesso!"});
    }catch(error){
      console.error("Erro ao cadastrar usuário");
      return res.status(500).json({error:"Erro ao cadastrar usuário"});
    }
  }

  //DELETE - Deletar usuário

  if(req.method === "DELETE"){
    const{id} = req.query;

    if(!id){
      return res.status(400).json({error:"ID usuário não fornecido."})
    }

    try{
      const usuario = await prisma.usuario.findUnique({
        where:{id_usuario : parseInt(id)},
      });

      if(!usuario){
        return res.status(404).json({error:"Usuario não encontrado"})
      }

      await prisma.usuario.delete({
        where:{id_usuario : parseInt(id)},
      });

      return res.status(201).end();
    }catch(error){
      console.error("Erro ao deletar usuario",error)
      return res.status(500).json({error:" Erro ao deletar usuario"});
    }
  }


  //PUT - Atualizar Usuario
  
  if(req.method === "PUT"){
    try{
      const{id,nome,email} = req.body;
      const usuarioAtualizado = await prisma.usuario.update({
        where:{id:Number(id)},
        nome,
        email,
      });

      return res.status(201).json(usuarioAtualizado)
    }catch(error){
      console.error("Erro ao atualizar usuario")
      return res.status(500).json({error:"Erro ao atualizar usuario"});
    }
  }

  //Método diferente de : GET , POST , PUT E DELETE
  return res.status(405).json({error:"Método não permitido"})
} 