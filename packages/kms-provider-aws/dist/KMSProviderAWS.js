"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KMSProviderAWS = void 0;
const core_1 = require("@web3-kms-signer/core");
const client_kms_1 = require("@aws-sdk/client-kms");
/**
 * A class who extends the abstract KMSProvider to facilitate cryptographic operations using
 * Amazon Web Services (AWS) Key Management Service (KMS). It enables the retrieval of public keys,
 * signing of digests, and creation of new cryptographic keys within AWS KMS.
 *
 */
class KMSProviderAWS extends core_1.KMSProvider {
    constructor(config) {
        super();
        this.kms = new client_kms_1.KMSClient(config);
    }
    /**
     * Retrieves the DER-encoded object as defined by ANS X9.62–2005.
     * @param keyId The aws identifier of the key.
     * @returns Promise resolving to the public key as a DER-encoded Buffer.
     */
    async getDerPublickey(keyId) {
        const key = await this.kms.send(new client_kms_1.GetPublicKeyCommand({
            KeyId: keyId
        }));
        if (!key.PublicKey) {
            throw new Error("AWSKMS: PublicKey is undefined.");
        }
        return Buffer.from(key.PublicKey);
    }
    /**
     * Signs a given digest using a private key stored in AWS KMS, identified by the given key ID.
     * @param keyId The aws identifier of the key.
     * @param digest The digest of the message to sign.
     * @returns Promise resolving to the signature as a Buffer.
     */
    async signDigest(keyId, digest) {
        const response = await this.kms.send(new client_kms_1.SignCommand({
            KeyId: keyId,
            Message: digest,
            MessageType: "DIGEST",
            SigningAlgorithm: "ECDSA_SHA_256",
        }));
        if (!response.Signature) {
            throw new Error("AWSKMS: Signature is undefined.");
        }
        return Buffer.from(response.Signature);
    }
    /**
     * Creates a new cryptographic key in AWS KMS for signing and verification purposes.
     * @returns Promise resolving to the new key's ID.
     */
    async createKey() {
        const response = await this.kms.send(new client_kms_1.CreateKeyCommand({
            KeySpec: "ECC_SECG_P256K1",
            KeyUsage: "SIGN_VERIFY"
        }));
        if (!response.KeyMetadata?.KeyId) {
            throw new Error("AWSKMS: keyId not exist.");
        }
        return response.KeyMetadata?.KeyId;
    }
}
exports.KMSProviderAWS = KMSProviderAWS;
//# sourceMappingURL=KMSProviderAWS.js.map