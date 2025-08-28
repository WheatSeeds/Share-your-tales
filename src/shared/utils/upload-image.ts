import { getSignedUrl } from "./get-signed-url";
import { putFilesS3 } from "./put-files-s3";

export const uploadImage = async (
  file: File,
  fileCategory: string,
): Promise<string> => {
  const signedUrl = await getSignedUrl(file.name, fileCategory);
  return await putFilesS3(file, signedUrl);
};
