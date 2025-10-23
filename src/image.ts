export abstract class Image {
  constructor(public src: string, public alt: string) {}
  abstract render(): string;
}