/******************************************************************************************
 * Objetivo: Arquivo responsavel pelo CRUD no Banco de dados MySQL na tabela filme_ator
 * data: 20/05/2026
 * Autor: Pedro Rodrigues Cruz
 * Versao: 1.0
 **********************************************************************************************/

const knex = require('knex')
const knexconfig = require('../../database_config_knex/knexFile.js')

const knexConex = knex(knexconfig.development)

const insertFilmeAtor = async function(filmeAtor){
    try {
        let dadosFilmeAtor = {
            id_filme: filmeAtor.id_filme,
            id_ator: filmeAtor.id_ator
        }

        let result = await knexConex('tbl_filme_ator').insert(dadosFilmeAtor)

        if(result)
            return result[0]
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

const updateFilmeAtor = async function(filmeAtor){
    try {
        let result = await knexConex('tbl_filme_ator')
            .where('id', filmeAtor.id)
            .update({
                id_filme: filmeAtor.id_filme,
                id_ator: filmeAtor.id_ator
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

const selectAllFilmeAtor = async function(){
    try {
        let result = await knexConex('tbl_filme_ator').select('*').orderBy('id', 'desc')

        if(Array.isArray(result))
            return result
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

const selectByIdFilmeAtor = async function(id){
    try {
        let result = await knexConex('tbl_filme_ator').select('*').where('id', id)

        if(Array.isArray(result))
            return result
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

const selectByIdFilme = async function(idFilme){
    try {
        let result = await knexConex('tbl_filme_ator').select('*').where('id_filme', idFilme)

        if(Array.isArray(result))
            return result
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

const selectByIdAtor = async function(idAtor){
    try {
        let result = await knexConex('tbl_filme_ator').select('*').where('id_ator', idAtor)

        if(Array.isArray(result))
            return result
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

const deleteFilmeAtor = async function(id){
    try {
        let result = await knexConex('tbl_filme_ator').where('id', id).delete()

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
    insertFilmeAtor,
    updateFilmeAtor,
    selectAllFilmeAtor,
    selectByIdFilmeAtor,
    selectByIdFilme,
    selectByIdAtor,
    deleteFilmeAtor
}
