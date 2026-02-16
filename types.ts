
export type ConversionState = 'IDLE' | 'FETCHING' | 'CONVERTING' | 'COMPLETED' | 'ERROR';

export interface VideoMetadata {
  title: string;
  author: string;
  duration: string;
  thumbnail: string;
  viewCount?: string;
}

export interface DownloadOption {
  quality: string;
  format: 'mp3' | 'mp4';
  size: string;
}

export enum TabType {
  VIDEO = 'video',
  AUDIO = 'audio'
}
