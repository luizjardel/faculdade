package model

import java.time.LocalDate
import java.time.Period

open class Pessoa {

    // propriedades do objeto
    var nome: String = ""
    var dataNascimento: LocalDate = LocalDate.of(2000, 5, 10)
    var peso: Int = 0
    var altura: Double = 0.0

    val idade: Int
        get() {
            return Period.between(dataNascimento, LocalDate.now()).years
        }

    open fun exibirDados() {
        println("Nome:  $nome")
        println("Peso:  $peso")
        println("Altura:  $altura")
        println("Data Nasc :  $dataNascimento")
        println("Idade: $idade")
        println("-------------------------")
    }
}

