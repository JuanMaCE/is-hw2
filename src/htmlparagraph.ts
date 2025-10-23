import { Paragraph } from './paragraph'

export class HtmlParagraph extends Paragraph {
    render(): string {
        return `<p>${this.text}</p>`;
    }
}
