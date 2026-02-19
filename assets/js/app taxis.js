
class Conductor {
    constructor({ nombre, licencia }) {
        this.nombre = nombre;
        this.licencia = licencia;
    }
}

class Taxi {
    constructor({ patente, marca, modelo, conductor }) {
        this.patente = patente;
        this.marca = marca;
        this.modelo = modelo;
        this.conductor = conductor;
    }

    info() {
        return `${this.marca} ${this.modelo} | Patente: ${this.patente} | Conductor: ${this.conductor.nombre} (Licencia ${this.conductor.licencia})`;
    }
}

class TaxiCargo extends Taxi {
    constructor(props) {
        super(props);
        this.capacidadCargaKg = props.capacidadCargaKg;
    }
    info() {
        return super.info() + ` | Carga: ${this.capacidadCargaKg}kg`;
    }
}


class TaxiPasajeros extends Taxi {
    constructor(props) {
        super(props);
        this.capacidadPasajeros = props.capacidadPasajeros;
    }
}


class TaxiTradicional extends TaxiPasajeros {
    constructor(props) {
        super(props);
        this.techoColor = "amarillo";
        if (props.conductor.licencia !== "A1") {
            throw new Error("TaxiTradicional requiere conductor con licencia clase A1");
        }
    }
}


class TaxiParticular extends TaxiPasajeros {
    constructor(props) {
        super(props);
        if (props.conductor.licencia !== "B") {
            throw new Error("TaxiParticular requiere conductor con licencia clase B");
        }
    }
}

class TaxiExpress extends TaxiParticular {
    constructor(props) {
        super(props);
        this.categoria = "Express";
    }
}

class TaxiPremium extends TaxiParticular {
    constructor(props) {
        super(props);
        this.categoria = "Premium";
        this.extras = props.extras || "Asientos de cuero";
    }
}


function probarTaxis() {
    try {
        console.log("--- PROBANDO TAXIS ---");
        const juan = new Conductor({ nombre: "Juan", licencia: "B" });
        const jose = new Conductor({ nombre: "Jose", licencia: "A1" });

        const t1 = new TaxiTradicional({ patente: "AABB-11", marca: "Hyundai", modelo: "Accent", conductor: jose, capacidadPasajeros: 4 });
        const t2 = new TaxiExpress({ patente: "CCBB-22", marca: "Hyundai", modelo: "Grand I10", conductor: juan, capacidadPasajeros: 4 });
        const t3 = new TaxiCargo({ patente: "TRUK-99", marca: "Chevrolet", modelo: "N400", conductor: juan, capacidadCargaKg: 500 });

        console.log(t1.info());
        console.log(t2.info());
        console.log(t3.info());
    } catch (error) {
        console.error("Error:", error.message);
    }
}