export type GuideMessageRole = "assistant" | "user";

export interface GuideMessage {
  id: string;
  role: GuideMessageRole;
  content: string;
  createdAt: string;
}
