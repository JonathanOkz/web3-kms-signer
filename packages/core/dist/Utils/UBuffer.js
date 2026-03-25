"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UBuffer = void 0;
class UBuffer {
    static bufferOrHex(input) {
        if (input instanceof Buffer) {
            return input;
        }
        return Buffer.from(input.replace('0x', ''), 'hex');
    }
}
exports.UBuffer = UBuffer;
//# sourceMappingURL=UBuffer.js.map