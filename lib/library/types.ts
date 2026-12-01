export type BookEntry = {
  id: string;
  title?: string;
  text: string;
  narrator?: string;
  reference: string;
  grade?: "صحيح" | "حسن";
  chapter?: string;
};

export type BookPack = {
  schemaVersion: 1;
  id: string;
  title: string;
  author: string;
  sourceNote: string;
  entries: BookEntry[];
};
