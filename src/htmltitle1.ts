import { Title1 } from './title1'

export class HtmlTitle1 extends Title1 {
    render(): string {
        return `<h1>${this.text}</h1>`;
    }
}