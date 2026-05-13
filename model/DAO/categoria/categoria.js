/******************************************************************************************
 * Objetivo: Arquivo responsavel pelo CRUD no Banco de dados MySQL na tabela categoria
 * data: 08/05/2026
 * Autor: Pedro Rodrigues Cruz
 * Versao: 1.0
 **********************************************************************************************/

const knex = require('knex')
const knexconfig = require('../../database_config_knex/knexFile.js')

const knexConex = knex(knexconfig.development)

const insertCategoria = async function(categoria){
    try {
        let dadosCategoria = {
            nome: categoria.nome,
            quantidade: categoria.quantidade
        }

        let result = await knexConex('tbl_categoria').insert(dadosCategoria)

        if(result)
            return result[0]
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

const updateCategoria = async function(categoria){
    try {
        let result = await knexConex('tbl_categoria')
            .where('id', categoria.id)
            .update({
                nome: categoria.nome,
                quantidade: categoria.quantidade
            })

        if(result > 0)
            return true
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

const selectAllCategoria = async function(){
    try {
        let result = await knexConex('tbl_categoria').select('*').orderBy('id', 'desc')

        if(Array.isArray(result))
            return result
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

const selectByIdCategoria = async function(id){
    try {
        let result = await knexConex('tbl_categoria').select('*').where('id', id)

        if(Array.isArray(result))
            return result
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

const deleteCategoria = async function(id){
    try {
        let result = await knexConex('tbl_categoria').where('id', id).delete()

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
    insertCategoria,
    updateCategoria,
    selectAllCategoria,
    selectByIdCategoria,
    deleteCategoria
}
