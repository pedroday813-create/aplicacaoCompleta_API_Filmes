/******************************************************************************************
 * Objetivo: Arquivo responsavel pelo CRUD no Banco de dados MySQL na tabela ator
 * data: 20/05/2026
 * Autor: Pedro Rodrigues Cruz
 * Versao: 1.0
 **********************************************************************************************/

const knex = require('knex')
const knexconfig = require('../../database_config_knex/knexFile.js')

const knexConex = knex(knexconfig.development)

const insertAtor = async function(ator){
    try {
        let dadosAtor = {
            nome: ator.nome,
            experiencia: ator.experiencia
        }

        let result = await knexConex('tbl_ator').insert(dadosAtor)

        if(result)
            return result[0]
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

const updateAtor = async function(ator){
    try {
        let result = await knexConex('tbl_ator')
            .where('id', ator.id)
            .update({
                nome: ator.nome,
                experiencia: ator.experiencia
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

const selectAllAtor = async function(){
    try {
        let result = await knexConex('tbl_ator').select('*').orderBy('id', 'desc')

        if(Array.isArray(result))
            return result
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

const selectByIdAtor = async function(id){
    try {
        let result = await knexConex('tbl_ator').select('*').where('id', id)

        if(Array.isArray(result))
            return result
        else
            return false

    } catch (error) {
        console.log(error)
        return false
    }
}

const deleteAtor = async function(id){
    try {
        let result = await knexConex('tbl_ator').where('id', id).delete()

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
    insertAtor,
    updateAtor,
    selectAllAtor,
    selectByIdAtor,
    deleteAtor
}
