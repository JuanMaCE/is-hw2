import { Quote } from './quote'

export class HtmlQuote extends Quote {
    render(): string {
        return `<blockquote>${this.text}</blockquote>`;
    }
}