/* Loading the environment variables from the appropriate environment file. */
const { config } = require("dotenv");
const { resolve } = require("path");

config({ path: resolve(__dirname, "../.env") });
config({ path: resolve(__dirname, "../.env.local"), override: true });

if (!process.env.NODE_ENV) {
    process.env.NODE_ENV = "local";
}
