import { Quote } from './quote'

export class MKQuote extends Quote {
    render(): string {
        return `> ${this.text}`;
    }
}
