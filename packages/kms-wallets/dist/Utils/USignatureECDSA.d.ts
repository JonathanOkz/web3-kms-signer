export declare class USignatureECDSA {
    /**
     * According to EIP-2, allowing transactions with any s value (from 0 to the max number on the secp256k1n curve),
     * opens a transaction malleability concern. This is why a signature with a value of s > secp256k1n / 2 (greater than half of the curve) is invalid,
     * i.e. it is a valid ECDSA signature but from an Ethereum perspective the signature is on the dark side of the curve.
     * The code above solves this by checking if the value of s is greater than secp256k1n / 2 (line 43). If that’s the case,
     * we’re on the dark side of the curve. We need to invert s (line 46) in order to get a valid Ethereum signature.
     * This works because the value of s does not define a distinct point on the curve. The value can be +s or -s,
     * either signature is valid from an ECDSA perspective.
     */
    static decodeRS(signature: Buffer): {
        r: Buffer;
        s: Buffer;
    };
    /**
     * candidate_1 = (chainId * 2 + 35) || 27
     * candidate_2 = (chainId * 2 + 36) || 28
     * v is the recovery id and it can be one of two possible values: `candidate_1` or `candidate_2`.
     * v is typically created during Ethereum's signing process and stored alongside the signature. Unfortunately,
     * we did not use an Ethereum function to generate the signature which is why we do not know the value of v yet.
     *
     * Using Ethereum's ecrecover(sig, v, r, s, chainId) function, we can recover the public key from an Ethereum signature.
     * Since we have the Ethereum account address, we already know what the outcome of this equation needs to be.
     * All we have to do is call this function twice, once with v = `candidate_1`, and in case that does not give us
     * the right address, a second time with v = `candidate_2`. One of the two calls should result in the Eth address.
     *
     * For EIP-1559 (type 2) and EIP-2930 (type 1) transactions, v must be the y-parity (0 or 1).
     * For legacy (type 0) transactions, v uses EIP-155 format (chainId * 2 + 35/36) or 27/28.
     */
    static calculateV(address: Buffer, digest: Buffer, r: Buffer, s: Buffer, chainId?: bigint, txType?: number): bigint;
}
//# sourceMappingURL=USignatureECDSA.d.ts.map