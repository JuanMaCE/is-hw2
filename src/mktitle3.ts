import { Title3 } from './title3';

export class MKTitle3 extends Title3 {
    render(): string{
        return `### ${this.text}`;
    }
}