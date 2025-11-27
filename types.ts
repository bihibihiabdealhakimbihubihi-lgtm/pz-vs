export interface GameInfo {
  title: string;
  gameIconUrl: string;
  version: string;
  platforms: string[];
  rating: string;
  reviews: string;
  downloads: string;
  developer: string;
  updatedDate: string;
  size: string;
}

export interface HeaderConfig {
  siteName: string;
  breadcrumb: string[];
  topButton: {
    text: string;
    color: string;
  };
}

export interface ScreenshotConfig {
  title: string;
  images: string[];
}

export interface DescriptionConfig {
  title: string;
  content: string;
  keyFeatures: string[];
}

export interface DownloadCardConfig {
  title: string;
  version: string;
  size: string;
  recommended: boolean;
  buttonText: string;
  link?: string;
}

export interface PageData {
  pageInfo: GameInfo;
  header: HeaderConfig;
  screenshots: ScreenshotConfig;
  description: DescriptionConfig;
  downloads: DownloadCardConfig[];
}