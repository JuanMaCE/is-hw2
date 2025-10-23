import { Paragraph } from './paragraph'

export class MKParagraph extends Paragraph {
    render(): string {
        return `${this.text}`;
    }
}
