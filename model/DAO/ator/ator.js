const knex = require('knex')
const knexconfig = require('../../database_config_knex/knexFile.js')
const { selectByIdFilme } = require('../filme/filme.js')
const knexConex = knex(knexconfig.development)

const inserirAtor = async function(ator) {

    try {
        let dadosAtor = {
            nome: ator.nome,
            experiencia: ator.experiencia
        }

        let result = await knexConex('tbl_ator').insert(dadosAtor)

        if(result)
            return result[0].insertId //retorna o id do BD
        else
            return false
        
        } catch (error) {
            return false
        }

}

const updateAtor = async function(ator) {
    
    try {
            let sql =  `update tbl_ator set 
                nome = '${ator.nome}',
                experiencia = '${ator.experiencia}'
                where id = ${ator.id};`
            
            let result = await knexConex.raw(sql)

            if(result)
                return true
            else 
                return false
        
        } catch (error) {
        }

}

const selectAllFilme = async function(){
    try {
        let result = await knexConex('tbl_ator').select('*')

        if(result.length > 0)
            return result
        else
            return false
        
    } catch (error) {
        return false
    }

}

selectByIdAtor = async function(id) {
    try {
        let result = await knexConex('tbl_ator').select('*').where('id', id)

        if(result.length > 0)
            return result
        else
            return false
        
    } catch (error) {
        return false
    }

}

deleteAtor = async function(id) {
    try {
        let result = await knexConex('tbl_ator').where('id', id).del()

        if(result)
            return true
        else
            return false
        
    } catch (error) {
        return false
    }

}

module.exports = {
    inserirAtor,
    updateAtor,
    selectAllFilme,
    selectByIdAtor,
    deleteAtor
}