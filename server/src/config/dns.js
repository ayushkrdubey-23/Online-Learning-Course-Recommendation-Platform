import dns from "node:dns";

// Work around the Windows Node.js DNS resolver issue.
dns.setServers([
  "8.8.8.8",
  "8.8.4.4"
]);

console.log(
  "[DNS] Configured Node.js DNS resolvers:",
  dns.getServers().join(", ")
);