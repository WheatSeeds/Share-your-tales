import { ApolloClient, createHttpLink, InMemoryCache } from "@apollo/client";
import { setContext } from "@apollo/client/link/context";

import { tokenService } from "../shared/lib/utils/token-service";

const httpLink = createHttpLink({
  uri: "https://internship-social-media.purrweb.net/graphql",
});

const authLink = setContext(async (_, { headers }) => {
  const token = await tokenService.get("token");
  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : "",
    },
  };
});

export const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});
