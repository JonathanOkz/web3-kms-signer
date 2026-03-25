"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UPublickeyKMS = void 0;
const tslib_1 = require("tslib");
const asn1js = tslib_1.__importStar(require("asn1js"));
const core_1 = require("@web3-kms-signer/core");
class UPublickeyKMS extends core_1.UPublickey {
    /******************
     * static
     */
    static fromPublickeyDerEncoding(input) {
        /**
         * Before calculating the Ethereum address, we need to get the raw value of the public key.
         * the input returns a DER-encoded X.509 public key, also known
         * asSubjectPublickeyInfo (SPKI), as defined in RFC 5280.
         * Use an ASN1 library that allows us to define this as a schema as `OBJECT IDENTIFIER `
         * https://www.rfc-editor.org/rfc/rfc5480#section-2
         */
        const schema = new asn1js.Sequence({ value: [
                new asn1js.Sequence({ value: [new asn1js.ObjectIdentifier()] }),
                new asn1js.BitString({ name: "objectIdentifier" }),
            ] });
        const parsed = asn1js.verifySchema(input, schema);
        if (!parsed.verified) {
            throw new Error(`Publickey: failed to parse. ${parsed.result.error}`);
        }
        const objectIdentifier = parsed.result.objectIdentifier.valueBlock.valueHex;
        /**
         * According to section 2.2 of RFC 5480, the first byte, 0x04 indicates that this is an uncompressed key.
         * We need to remove this byte for the public key to be correct. Once we delete the first byte, we get the
         * raw public key that can be used to calculate our Ethereum address.
         */
        const publickey = objectIdentifier.slice(1); // remove 0x04
        return new core_1.UPublickey(Buffer.from(publickey));
    }
}
exports.UPublickeyKMS = UPublickeyKMS;
//# sourceMappingURL=UPublickeyKMS.js.map