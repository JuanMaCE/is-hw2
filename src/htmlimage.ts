import { Image } from './image'

export class HtmlImage extends Image {
    render(): string {
        return `<img src="${this.src}" alt="${this.alt}">`;
    }
}
