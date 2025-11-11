import { getFullnodeUrl } from "@mysten/sui/client";
import { createNetworkConfig } from "@mysten/dapp-kit";

/**
 * Package ID retrieved from transaction summary, after runnning `sui client publish`
 *
 * Example:
 * ```bash
 *  Published Objects:
 * ┌──
 * │ PackageID: 0x4547b4719188dffaf000363674e303e6b7009a59157e1e4963446fc098c64c68
 * │ Version: 1
 * │ Digest: HB5Bcoo7jk5xDusnzqXNLjaLLqswLtKGAQgpUyMczWjH
 * │ Modules: arena, hero, marketplace
 * └──
 */
const PACKAGE_ID = "0x4547b4719188dffaf000363674e303e6b7009a59157e1e4963446fc098c64c68";

const { networkConfig, useNetworkVariable, useNetworkVariables } =
  createNetworkConfig({
    devnet: {
      url: getFullnodeUrl("devnet"),
      variables: { packageId: PACKAGE_ID },
    },
    testnet: {
      url: getFullnodeUrl("testnet"),
      variables: { packageId: PACKAGE_ID },
    },
    mainnet: {
      url: getFullnodeUrl("mainnet"),
      variables: { packageId: PACKAGE_ID },
    },
  });

export { useNetworkVariable, useNetworkVariables, networkConfig };
