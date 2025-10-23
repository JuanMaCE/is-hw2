import h1 from "./h1";

export default class ConcreteH1HTML implements h1 {
    h1(data: string): string {
        const new_data = "<h1>" + data + "</h1>";
        return new_data
    }
}