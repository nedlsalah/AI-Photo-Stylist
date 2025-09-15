
export enum Screen {
  Upload = 'UPLOAD',
  Generating = 'GENERATING',
  Results = 'RESULTS',
}

export interface UploadedImage {
  file: File;
  base64: string;
  mimeType: string;
}

export interface GeneratedImage {
  id: number;
  title: string;
  src: string;
}

export interface Prompt {
  id: number;
  title: string;
  prompt: string;
}
