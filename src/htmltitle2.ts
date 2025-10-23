import { Title2 } from './title2'

export class HtmlTitle2 extends Title2 {
    render(): string {
        return `<h2>${this.text}</h2>`;
    }
}