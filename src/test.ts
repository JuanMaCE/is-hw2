// Interfaces para los productos
interface ProductA {
    operationA(): string;
}

interface ProductB {
    operationB(): string;
    collaborateWithProductA(productA: ProductA): string;
}

// Interface Abstract Factory
interface AbstractFactory {
    createProductA(): ProductA;
    createProductB(): ProductB;
}

// Implementaciones concretas de ProductA
class ConcreteProductA1 implements ProductA {
    operationA(): string {
        return "Result of ProductA1";
    }
}

class ConcreteProductA2 implements ProductA {
    operationA(): string {
        return "Result of ProductA2";
    }
}

// Implementaciones concretas de ProductB
class ConcreteProductB1 implements ProductB {
    operationB(): string {
        return "Result of ProductB1";
    }

    collaborateWithProductA(productA: ProductA): string {
        return `ProductB1 collaborating with (${productA.operationA()})`;
    }
}

class ConcreteProductB2 implements ProductB {
    operationB(): string {
        return "Result of ProductB2";
    }

    collaborateWithProductA(productA: ProductA): string {
        return `ProductB2 collaborating with (${productA.operationA()})`;
    }
}

// Implementaciones concretas de AbstractFactory
class ConcreteFactory1 implements AbstractFactory {
    createProductA(): ProductA {
        return new ConcreteProductA1();
    }

    createProductB(): ProductB {
        return new ConcreteProductB1();
    }
}

class ConcreteFactory2 implements AbstractFactory {
    createProductA(): ProductA {
        return new ConcreteProductA2();
    }

    createProductB(): ProductB {
        return new ConcreteProductB2();
    }
}

// Cliente
class Client {
    private factory: AbstractFactory;

    constructor(f: AbstractFactory) {
        this.factory = f;
    }

    someOperation(): string {
        const productA = this.factory.createProductA();
        const productB = this.factory.createProductB();

        return `
            ${productA.operationA()}
            ${productB.operationB()}
            ${productB.collaborateWithProductA(productA)}
        `;
    }

    // Método para cambiar la factory en tiempo de ejecución
    setFactory(f: AbstractFactory): void {
        this.factory = f;
    }
}

// Ejemplo de uso
function main() {
    // Usando ConcreteFactory1
    const factory1 = new ConcreteFactory1();
    const client1 = new Client(factory1);
    console.log("Client with Factory 1:");
    console.log(client1.someOperation());

    console.log("\n" + "=".repeat(50) + "\n");

    // Usando ConcreteFactory2
    const factory2 = new ConcreteFactory2();
    const client2 = new Client(factory2);
    console.log("Client with Factory 2:");
    console.log(client2.someOperation());

    console.log("\n" + "=".repeat(50) + "\n");

    // Cambiando la factory en tiempo de ejecución
    client1.setFactory(factory2);
    console.log("Client 1 with Factory 2:");
    console.log(client1.someOperation());
}

// Ejecutar ejemplo
main();