import model.Funcionario
import model.Pessoa

fun main() {
    var pessoa = Pessoa()
    pessoa.nome = "Maria"
    pessoa.peso = 58
    pessoa.exibirDados()

    var funcionario = Funcionario()
    funcionario.nome = "José"
    funcionario.peso = 78
    funcionario.altura = 1.85
    funcionario.cargo = "Desenvolvedor Android"
    funcionario.salario = 15000.0

    funcionario.exibirDados()
}


