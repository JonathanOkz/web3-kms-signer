"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KMSWallets = void 0;
const core_1 = require("@web3-kms-signer/core");
const UPublickeyKMS_1 = require("./Utils/UPublickeyKMS");
const USignatureECDSA_1 = require("./Utils/USignatureECDSA");
/**
 * The KMSWallets class extends the abstract Wallets class, offering a specialized implementation
 * for managing wallets through Key Management Services (KMS). It utilizes a KMSProvider for
 * cryptographic operations such as public key retrieval and digital signature creation. This class
 * facilitates dynamic integration with different KMS providers, enabling secure key management.
 *
 */
class KMSWallets extends core_1.Wallets {
    constructor(provider) {
        super();
        this.provider = provider;
    }
    /**
     * Returns the provider's name, prefixed with 'KMS_WALLETS_' to indicate the type of wallet.
     * @returns The name of the provider as a string.
     */
    get PROVIDER() {
        return `KMS_WALLETS_${this.provider.constructor.name}`;
    }
    /**
     * Retrieves the public key for a given key identifier, processing the DER-encoded key
     * from the KMSProvider into a usable format.
     * @param keyId The identifier of the key.
     * @returns A Promise that resolves to the public key as a Buffer.
     */
    async getPublickey(keyId) {
        const derPublickey = await this.provider.getDerPublickey(keyId);
        return UPublickeyKMS_1.UPublickeyKMS.fromPublickeyDerEncoding(derPublickey).getPublickey();
    }
    /**
     * Signs a digest with a private key identified by keyId, using the KMSProvider.
     * @param account An object containing the keyId and optional address of the signing account.
     * @param digest The digest to be signed.
     * @param chainId Optional chain ID to specify the blockchain network.
     * @param txType Optional transaction type (0=legacy, 1=EIP-2930, 2=EIP-1559) for correct v value format.
     * @returns A Promise that resolves to an ECDSASignature object.
     */
    async ecsign(account, digest, chainId, txType) {
        const { r, s } = USignatureECDSA_1.USignatureECDSA.decodeRS(await this.provider.signDigest(account.keyId, digest));
        const address = (!account.address) ? await this.getAddress(account.keyId) : account.address;
        const v = USignatureECDSA_1.USignatureECDSA.calculateV(address, digest, r, s, chainId, txType);
        if (v == BigInt(-1)) {
            throw new Error("ServerKMS: v is invalid.");
        }
        return { r, s, v };
    }
}
exports.KMSWallets = KMSWallets;
//# sourceMappingURL=KMSWallets.js.map