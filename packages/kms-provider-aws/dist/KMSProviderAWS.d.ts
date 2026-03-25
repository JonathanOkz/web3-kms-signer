import { KMSProvider } from "@web3-kms-signer/core";
import { KMSClientConfig } from "@aws-sdk/client-kms";
/**
 * A class who extends the abstract KMSProvider to facilitate cryptographic operations using
 * Amazon Web Services (AWS) Key Management Service (KMS). It enables the retrieval of public keys,
 * signing of digests, and creation of new cryptographic keys within AWS KMS.
 *
 */
export declare class KMSProviderAWS extends KMSProvider {
    private kms;
    constructor(config: KMSClientConfig);
    /**
     * Retrieves the DER-encoded object as defined by ANS X9.62–2005.
     * @param keyId The aws identifier of the key.
     * @returns Promise resolving to the public key as a DER-encoded Buffer.
     */
    getDerPublickey(keyId: string): Promise<Buffer>;
    /**
     * Signs a given digest using a private key stored in AWS KMS, identified by the given key ID.
     * @param keyId The aws identifier of the key.
     * @param digest The digest of the message to sign.
     * @returns Promise resolving to the signature as a Buffer.
     */
    signDigest(keyId: string, digest: Buffer): Promise<Buffer>;
    /**
     * Creates a new cryptographic key in AWS KMS for signing and verification purposes.
     * @returns Promise resolving to the new key's ID.
     */
    createKey(): Promise<string>;
}
//# sourceMappingURL=KMSProviderAWS.d.ts.map