import { Title1 } from './title1'
import { Title2 } from './title2'
import { Title3 } from './title3'
import { Paragraph } from './paragraph'
import { Quote } from './quote'
import { Image } from './image'

export abstract class DataFactory{
    abstract createTitle1(text: string): Title1;
    abstract createTitle2(text: string): Title2;
    abstract createTitle3(text: string): Title3;
    abstract createParagraph(text: string): Paragraph;
    abstract createQuote(text: string): Quote;
    abstract createImage(src: string, alt: string): Image;
}