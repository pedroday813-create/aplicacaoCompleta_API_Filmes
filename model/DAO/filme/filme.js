/******************************************************************************************
 * objetivo: Arquivo responsavel pelo CRUD no Banco de dados MySQL na tabela filmes
 * data: 15/04/2026
 * Autor: Pedro Rodrigues Cruz
 * Versao: 1.0
 **********************************************************************************************/

//Import do knexfile para acessar as configurações do banco de dados
const knex = require('knex')

//importe do arquivo de configuração para conexão com banco de dados MySQL
const knexconfig = require('../../database_config_knex/knexFile.js')


//Criar a conexão com o banco de dados utilizando as configurações do knexfile
const knexConex = knex(knexconfig.development)

//Função para Inserir dados na tabela de filmes
const insertFilme = async function(filme){

    try {
        let dadosFilme = {
            nome: filme.nome,
            data_lancamento: filme.data_lancamento,
            dutacao: filme.duracao,
            snopse: filme.snopse,
            avaliacao: filme.avaliacao,
            valor: filme.valor,
            capa: filme.capa
        }

        if(filme.id_classificacao)
            dadosFilme.id_classificacao = filme.id_classificacao

        let result = await knexConex('tbl_filme').insert(dadosFilme)

        if(result)
            return result[0] //retorna o id do BD
        else
            return false
        
        } catch (error) {
            return false
        }
}
//funcao para atualizar um filme existente na tabela
const updateFilme = async function(filme){

    try {
            let dadosFilme = {
                nome: filme.nome,
                data_lancamento: filme.data_lancamento,
                dutacao: filme.duracao,
                snopse: filme.snopse,
                avaliacao: filme.avaliacao,
                valor: filme.valor,
                capa: filme.capa
            }

            if(filme.id_classificacao)
                dadosFilme.id_classificacao = filme.id_classificacao

            let result = await knexConex('tbl_filme')
                .where('id', filme.id)
                .update(dadosFilme)

            if(result > 0)
                return true
            else 
                return false
        
        
        } catch (error) {
            console.log(error)
            return false
        }

}

//Função para retornar todo os dados da tabela de filme
const selectAllFilme = async function(){

    try {
        let result = await knexConex('tbl_filme').select('*').orderBy('id', 'desc')

        if(Array.isArray(result)){
            return result
        }else {
            return false
        }
        

    } catch (error) {
        return false
    }

}

//função para retornar os dados do filme filtrado pelo id
const selectByIdFilme = async function(id){

    try {
        let result = await knexConex('tbl_filme').select('*').where('id', id)

        if(Array.isArray(result)){
            return result
        }else {
            return false
        }
    } catch (error) {
        console.log(error);
        return false
    }
    

}

// função para excluir um filme pelo id
const deleteFilme = async function(id){
    try {
        let result = await knexConex('tbl_filme').where('id', id).delete()

        if(result > 0)
            return true
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

module.exports = {
    insertFilme,
    updateFilme,
    selectAllFilme,
    selectByIdFilme,
    deleteFilme
}


