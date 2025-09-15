import { tokenService } from "../lib/utils/token-service";

export const getSignedUrl = async (
  fileName: string,
  fileCategory = "POSTS",
) => {
  const url = new URL(
    "/v1/aws/signed-url",
    "https://internship-social-media.purrweb.net",
  );
  url.searchParams.append("fileName", fileName);
  url.searchParams.append("fileCategory", fileCategory);

  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${await tokenService.get("token")}`,
      accept: "application/json",
    },
  });

  return response.text();
};
