export interface Chapter {
  id: string;
  title: string;
  content: string; // HTML content
  releasedDate: string;
  nextChapterDate?: string;
  ratings: number[]; // each rating is 1-5
}

export interface Movie {
  id: string;
  name: string;
  writer: string;
  coverPhoto: string; // base64 or URL
  chapters: Chapter[];
  createdAt: string;
}
