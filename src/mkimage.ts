import { Image } from './image'

export class MKImage extends Image {
    render(): string {
        return `![${this.alt}](${this.src})`;
    }
}
