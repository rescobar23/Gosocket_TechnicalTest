import { IProcessor } from './IProcessor';
import { TextTransformProcessor } from './TextTransformProcessor';
import { ChangeStructureProcessor } from './ChangeStructureProcessor';
import { AddtionalRulesProcessor } from './AdditionalRulesProcessor';

export class Processor {
    get(type: string): IProcessor{

        switch (type) {
            case "text-transform":
                return new TextTransformProcessor();
            case "change-structure":
                return new ChangeStructureProcessor();
            case "additional-rules":
                return new AddtionalRulesProcessor();
            default:
                throw new Error("Tipo de Procesamiento no implementado.");
        }
    }
}