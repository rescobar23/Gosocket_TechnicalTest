import { IProcessor } from './IProcessor';

export class ChangeStructureProcessor implements IProcessor {
    process(payload: string): string{
        // Implementacion de modificacion de estructura al payload
        return payload;
    }
}