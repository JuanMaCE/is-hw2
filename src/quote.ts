export abstract class Quote {
  constructor(public text: string) {}
  abstract render(): string;
}