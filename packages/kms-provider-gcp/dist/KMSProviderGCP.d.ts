import { KMSProvider } from "@web3-kms-signer/core";
interface KeyManagementServiceClientPath {
    projectId: string;
    locationId: string;
    keyRingId: string;
}
/**
 * A class who extends the abstract KMSProvider to implement key management and cryptographic
 * operations using Google Cloud Platform's Key Management Service (KMS). It provides methods
 * to retrieve DER-encoded public keys, sign digests with private keys managed by GCP KMS,
 * and manage cryptographic keys and key rings within GCP KMS.
 *
 */
export declare class KMSProviderGCP extends KMSProvider {
    private kms;
    private path?;
    constructor(config: {
        keyFilename: string;
    });
    setPath(path: KeyManagementServiceClientPath): void;
    /**
     * Retrieves the DER-encoded object as defined by ANS X9.62–2005.
     * @param keyId The gcp identifier of the key.
     * @returns Promise resolving to the DER-encoded public key.
     */
    getDerPublickey(keyId: string): Promise<Buffer>;
    /**
     * Signs a digest using a private key stored in GCP KMS, returning the signature.
     * @param keyId The gcp identifier of the key.
     * @param digest The digest to sign, as a Buffer.
     * @returns Promise resolving to the signature, as a Buffer.
     */
    signDigest(keyId: string, digest: Buffer): Promise<Buffer>;
    /**
     * Asynchronously creates a new cryptographic key within a specified key ring in Google Cloud Platform's Key Management Service (GCP KMS).
     * This method allows for the specification of the protection level for the key, with options for hardware security module (HSM)
     * or software-based protection. It generates a unique identifier for the key, constructs the cryptographic key with the specified
     * protection level, and associates it with a key ring defined by the `path` property of the class instance.
     *
     * @param {'HSM' | 'SOFTWARE'} [protectionLevel='SOFTWARE'] - The desired protection level for the new cryptographic key.
     * @returns {Promise<string>} A promise that resolves to the unique identifier (UUID) of the newly created cryptographic key.
     * @throws {Error} Throws an error if the path to the key ring is undefined or if the key creation fails in GCP KMS.
     */
    createKey(protectionLevel?: 'HSM' | 'SOFTWARE'): Promise<string>;
    /**
     * Creates a new key ring in GCP KMS to organize crypto keys.
     * @param keyRingId The identifier for the new key ring.
     * @returns The ID of the created key ring.
     */
    createKeyRing(keyRingId: string): Promise<string>;
}
export {};
//# sourceMappingURL=KMSProviderGCP.d.ts.map