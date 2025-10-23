import { Title3 } from './title3'

export class HtmlTitle3 extends Title3 {
    render(): string {
        return `<h3>${this.text}</h3>`;
    }
}