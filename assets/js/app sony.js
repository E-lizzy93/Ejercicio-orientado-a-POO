class ProductoSony {
    constructor(nombre, modelo, precio, categoria) {
        this.nombre = nombre;
        this.modelo = modelo;
        this.precio = precio;
        this.categoria = categoria;
    }
    mostrarInfo() {
        console.log(`[${this.categoria}] ${this.nombre} - Modelo: ${this.modelo} | Precio: $${this.precio}`);
    }
}

class Televisor extends ProductoSony {
    constructor(nombre, modelo, precio, pulgadas) {
        super(nombre, modelo, precio, "Televisores");
        this.pulgadas = pulgadas;
    }
}

class Consola extends ProductoSony {
    constructor(nombre, modelo, precio, almacenamiento) {
        super(nombre, modelo, precio, "Consolas");
        this.almacenamiento = almacenamiento;
    }
}


function probarSony() {
    console.log("--- CATÁLOGO SONY ---");
    const tv1 = new Televisor("Bravia XR", "X90K", 899990, 65);
    const play5 = new Consola("PlayStation 5", "Slim Edition", 549990, "1TB");
    
    tv1.mostrarInfo();
    play5.mostrarInfo();
}