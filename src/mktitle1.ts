import { Title1 } from './title1';

export class MKTitle1 extends Title1 {
    render(): string{
        return `# ${this.text}`;
    }
}