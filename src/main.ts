import { MKFactory } from './mkfactory'
import { HtmlFactory } from './htmlfactory'
import { Client } from './client'

import * as fs from "fs";

const jsonData = fs.readFileSync("prueba.json", "utf-8");
const parsed = JSON.parse(jsonData);

const data = parsed.data;
const convert = parsed.convert;


let factory: MKFactory | HtmlFactory;

if (convert === "markdown") {
    factory = new MKFactory();
} else {
    factory = new HtmlFactory();
}

const client = new Client(factory);

const content = client.generateData(data);

console.log(content);
