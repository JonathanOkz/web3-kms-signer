import { ECDSASignature, Wallets, KMSProvider } from "@web3-kms-signer/core";
/**
 * The KMSWallets class extends the abstract Wallets class, offering a specialized implementation
 * for managing wallets through Key Management Services (KMS). It utilizes a KMSProvider for
 * cryptographic operations such as public key retrieval and digital signature creation. This class
 * facilitates dynamic integration with different KMS providers, enabling secure key management.
 *
 */
export declare class KMSWallets extends Wallets {
    private provider;
    constructor(provider: KMSProvider);
    /**
     * Returns the provider's name, prefixed with 'KMS_WALLETS_' to indicate the type of wallet.
     * @returns The name of the provider as a string.
     */
    get PROVIDER(): string;
    /**
     * Retrieves the public key for a given key identifier, processing the DER-encoded key
     * from the KMSProvider into a usable format.
     * @param keyId The identifier of the key.
     * @returns A Promise that resolves to the public key as a Buffer.
     */
    getPublickey(keyId: string): Promise<Buffer>;
    /**
     * Signs a digest with a private key identified by keyId, using the KMSProvider.
     * @param account An object containing the keyId and optional address of the signing account.
     * @param digest The digest to be signed.
     * @param chainId Optional chain ID to specify the blockchain network.
     * @param txType Optional transaction type (0=legacy, 1=EIP-2930, 2=EIP-1559) for correct v value format.
     * @returns A Promise that resolves to an ECDSASignature object.
     */
    ecsign(account: {
        keyId: string;
        address?: Buffer;
    }, digest: Buffer, chainId?: bigint, txType?: number): Promise<ECDSASignature>;
}
//# sourceMappingURL=KMSWallets.d.ts.map