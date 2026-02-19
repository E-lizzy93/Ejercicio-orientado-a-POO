class Sumatoria {
    constructor(base) {
        this.base = base;
        this.total = base;
        this.paso = 1; 
        
       
        console.log(`[Constructor] Objeto creado con base = ${this.base}, Total inicial: ${this.total}`);
    }

    sumar() {
        let anterior = this.total;
        
        let incrementoActual = this.base + this.paso;
        this.total += incrementoActual;
        
        
        console.log(`[sumar()] Sumatoria: ${anterior} + ${incrementoActual} = ${this.total}`);
        
        
        this.paso++;
    }
}

const numeroBaseAzar = Math.floor(Math.random() * 10) + 1;

const miSumatoria = new Sumatoria(numeroBaseAzar);

function ejecutarSumatoria() {
    miSumatoria.sumar();
}