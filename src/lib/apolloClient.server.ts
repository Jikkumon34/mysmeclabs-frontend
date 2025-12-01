// lib/apolloClient.server.ts (server-only)
import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";
import fetch from "cross-fetch";

export function createApolloClientServer() {
  return new ApolloClient({
    ssrMode: true,
    link: new HttpLink({
      uri: process.env.GRAPHQL_ENDPOINT ?? "http://localhost:8000/graphql/",
      fetch,
    }),
    cache: new InMemoryCache(),
  });
}
