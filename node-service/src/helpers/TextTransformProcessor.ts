import { IProcessor } from './IProcessor';

export class TextTransformProcessor implements IProcessor{
    process(payload: string): string{
        // Implementacion de Transformacion de text al payload
        return payload;
    }
}