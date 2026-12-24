import { OAuthProvider } from "@cloudflare/workers-oauth-provider";
import { AuthHandler } from "./auth";
import { ComputrabajoMcpHandler } from "./mcp-handler";

const MCP_PATH = "/mcp";

function createProvider(origin: string): OAuthProvider<Env> {
  return new OAuthProvider<Env>({
    apiRoute: MCP_PATH,
    apiHandler: ComputrabajoMcpHandler,
    defaultHandler: AuthHandler,
    authorizeEndpoint: "/authorize",
    tokenEndpoint: "/oauth/token",
    clientRegistrationEndpoint: "/oauth/register",
    clientIdMetadataDocumentEnabled: true,
    scopesSupported: ["mcp"],
    // Existing grants are bound to this exact URL: changing it signs every user out.
    resourceMetadata: { resource: `${origin}${MCP_PATH}` },
  });
}

export default {
  fetch(request, env, ctx) {
    return createProvider(new URL(request.url).origin).fetch(request, env, ctx);
  },
} satisfies ExportedHandler<Env>;
