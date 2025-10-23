import { Title2 } from './title2';

export class MKTitle2 extends Title2 {
    render(): string{
        return `## ${this.text}`;
    }
}