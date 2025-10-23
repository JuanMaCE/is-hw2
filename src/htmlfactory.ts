import { DataFactory } from './datafactory'

import { HtmlTitle1 } from './htmltitle1'
import { HtmlTitle2 } from './htmltitle2'
import { HtmlTitle3 } from './htmltitle3'
import { HtmlParagraph } from './htmlparagraph'
import { HtmlQuote } from './htmlquote'
import { HtmlImage } from './htmlimage'
import { Title1 } from './title1'
import { Title2 } from './title2'
import { Title3 } from './title3'
import { Paragraph } from './paragraph'
import { Quote } from './quote'
import { Image } from './image'

export class HtmlFactory extends DataFactory {
    createTitle1(text: string): Title1 {
        return new HtmlTitle1(text);
    }
    
    createTitle2(text: string): Title2 {
        return new HtmlTitle2(text);
    }

    createTitle3(text: string): Title3 {
        return new HtmlTitle3(text);
    }

    createParagraph(text: string): Paragraph {
        return new HtmlParagraph(text);
    }

    createQuote(text: string): Quote {
        return new HtmlQuote(text);
    }

    createImage(src: string, alt: string): Image {
        return new HtmlImage(src, alt);
    }
}
