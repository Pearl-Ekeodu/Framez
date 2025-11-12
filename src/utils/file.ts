export type LocalImage = {
  uri: string;
  mimeType?: string;
};

export const uriToBlob = async (uri: string): Promise<Blob> => {
  const response = await fetch(uri);

  if (!response.ok) {
    throw new Error('Unable to read local file data.');
  }

  return response.blob();
};
