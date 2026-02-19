import mongoose from "mongoose";
import debug from "debug";
import config from "config";

// Correct namespaces
const dbgr = debug("development:mongoose");
const ssvr = debug("development:sevvs"); // fixed typo

// Enable debug for both namespaces
debug.enable("development:mongoose,development:sevvs");

// Connect to MongoDB
const db = mongoose
  .connect(`${config.get("MONGODB_URI")}/scatch`)
  .then(() => {
    dbgr("✅ Connected to DB"); // DB log
  })
  .catch((err) => {
    console.error(err);
  });

// Server / general log
ssvr("🚀 Server ready");

export { db };

// set DEBUG=development:*
// unset DEBUG=
