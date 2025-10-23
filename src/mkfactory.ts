import { DataFactory } from './datafactory'

import { MKTitle1 } from './mktitle1'
import { MKTitle2 } from './mktitle2'
import { MKTitle3 } from './mktitle3'
import { MKParagraph } from './mkparagraph'
import { MKQuote } from './mkquote'
import { MKImage } from './mkimage'
import { Title1 } from './title1'
import { Title2 } from './title2'
import { Title3 } from './title3'
import { Paragraph } from './paragraph'
import { Quote } from './quote'
import { Image } from './image'

export class MKFactory extends DataFactory {
    createTitle1(text: string): Title1 {
        return new MKTitle1(text);
    }
    
    createTitle2(text: string): Title2 {
        return new MKTitle2(text);
    }

    createTitle3(text: string): Title3 {
        return new MKTitle3(text);
    }

    createParagraph(text: string): Paragraph {
        return new MKParagraph(text);
    }

    createQuote(text: string): Quote {
        return new MKQuote(text);
    }

    createImage(src: string, alt: string): Image {
        return new MKImage(src, alt);
    }
}
