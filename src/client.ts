import { DataFactory } from './datafactory'
import { Image } from './image';
import { Paragraph } from './paragraph';
import { Quote } from './quote';
import { Title1 } from './title1';
import { Title2 } from './title2';
import { Title3 } from './title3';

export class Client {
    private factory: DataFactory;

    constructor(factory: DataFactory){
        this.factory = factory;
    }

    generateData(jsonfile: any): string{
        const elements: (Title1 | Title2 | Title3 | Paragraph | Quote | Image)[] = [];

        if (jsonfile.title1) elements.push(this.factory.createTitle1(jsonfile.title1));
        if (jsonfile.title2) elements.push(this.factory.createTitle2(jsonfile.title2));
        if (jsonfile.title3) elements.push(this.factory.createTitle3(jsonfile.title3));

        if (jsonfile.paragraph) elements.push(this.factory.createParagraph(jsonfile.paragraph));

        if (jsonfile.quote) elements.push(this.factory.createQuote(jsonfile.quote));

        if (jsonfile.image) elements.push(this.factory.createImage(jsonfile.image.src, jsonfile.image.alt));

        return elements.map(e => e.render()).join("\n\n");
    }
}