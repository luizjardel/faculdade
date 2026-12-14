fun main (args:Array<String>){
    var a = 10
    var b = 20

    somar(a, b)
    somar(valor1 = 5,  valor2 = 8)
}

fun somar(valor1: Int,valor2: Int){
    println("A soma é ${valor1 + (valor2) * 10}")
}