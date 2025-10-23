export abstract class Paragraph {
  constructor(public text: string) {}
  abstract render(): string;
}