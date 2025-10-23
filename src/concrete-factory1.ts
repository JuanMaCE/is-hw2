import AbstractFactory from "./abstract-factory";
import ConcreteH1HTML from "./concrete-H1-HTML";

export default class ConcreteFactory1 implements AbstractFactory {

    create_h1(data: string): string {
        const header1 = new ConcreteH1HTML()
        const text = header1.h1(data);
        return text;
    }

    create_h2(data: string): string {
        const h2 = "<h2>" + data + "</h2>";
        return h2
    }

}   