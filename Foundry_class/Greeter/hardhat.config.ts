import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
require("dotenv").config();

const { CELO_SEPOLIA_URL, PRIVATE_KEY } = process.env;
const config: HardhatUserConfig = {
  solidity: "0.8.30",
  networks: {
    celoAlfajores: {
      url: `${CELO_SEPOLIA_URL}`,  // Using more reliable RPC
      accounts: [`0x${PRIVATE_KEY}`],
      chainId: 11142220,
    },
  },
};

export default config;
