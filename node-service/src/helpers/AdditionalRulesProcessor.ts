import { IProcessor } from './IProcessor';

export class AddtionalRulesProcessor implements IProcessor{
    
    process(payload: string): string{
        // Implementacion de reglas adicionales al payload
        return payload;
    }
}