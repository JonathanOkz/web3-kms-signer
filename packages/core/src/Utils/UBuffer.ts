export class UBuffer {
    public static bufferOrHex(input: Buffer | string) {
        if (input instanceof Buffer) {
            return input;
        }
        return Buffer.from((input as string).replace('0x', ''), 'hex');
    }
}