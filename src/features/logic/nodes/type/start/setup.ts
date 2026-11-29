import { type Node } from "@xyflow/react";
import z from "zod";
import { nodeSharedDataSchema, shortcutSchema } from "../schema";

export const nodeSchema = nodeSharedDataSchema.extend({
  coreShortcuts: z.array(shortcutSchema),
  shortcuts: z.array(shortcutSchema),
});

export type TypeNodeData = z.infer<typeof nodeSchema>;

export type TypeNode = Node<TypeNodeData, "start">;

export const defaultData: TypeNode["data"] = {
  label: "Start",
  coreShortcuts: [
    {
      id: "g",
      name: "Google",
      triggers: ["g", "google"],
      phrase: "{{phrase}}",
      detectionStrategy: { place: "both", shouldRequireSpace: true },
      type: "search-text",
      searchEngine: "google",
    },
    {
      id: "site",
      name: "site:",
      triggers: ["site:"],
      phrase: "{{phrase|raw}}",
      detectionStrategy: { place: "middle", shouldRequireSpace: false },
      type: "search-text",
      searchEngine: "google",
    },
    {
      id: "img",
      name: "Images",
      triggers: ["img"],
      phrase: "{{phrase}}",
      detectionStrategy: { place: "both", shouldRequireSpace: true },
      type: "search-image",
      searchEngine: "google",
    },
    {
      id: "filetype",
      name: "filetype:",
      triggers: ["filetype:"],
      phrase: "{{phrase|raw}}",
      detectionStrategy: { place: "middle", shouldRequireSpace: false },
      type: "search-image",
      searchEngine: "google",
    },
    {
      id: "gif",
      name: ".gif",
      triggers: ["gif"],
      phrase: "{{phrase}} filetype:gif",
      detectionStrategy: { place: "both", shouldRequireSpace: true },
      type: "search-image",
      searchEngine: "google",
    },
    {
      id: "gm",
      name: "Map",
      triggers: ["gm", "map"],
      phrase: "{{phrase}}",
      detectionStrategy: { place: "both", shouldRequireSpace: true },
      type: "search-location",
      searchEngine: "google",
    },
  ],
  shortcuts: [
    {
      id: "meme",
      name: "Memes",
      triggers: ["meme"],
      phrase: "{{phrase}} meme",
      detectionStrategy: { place: "both", shouldRequireSpace: true },
      type: "search-image",
      searchEngine: "google",
    },
    {
      id: "?",
      name: "ChatGPT",
      triggers: ["?"],
      phrase: "{{phrase}}?",
      detectionStrategy: { place: "end", shouldRequireSpace: false },
      type: "ask-chatbot",
      searchEngine: "chatgpt",
    },
    {
      id: "pl",
      name: "Tłumacz",
      triggers: ["pl"],
      phrase: "Przetłumacz na polski: {{phrase}}",
      detectionStrategy: { place: "both", shouldRequireSpace: true },
      type: "ask-chatbot",
      searchEngine: "chatgpt",
    },
    {
      id: "en",
      name: "Translate",
      triggers: ["en"],
      phrase: "Przetłumacz na angielski: {{phrase}}",
      detectionStrategy: { place: "both", shouldRequireSpace: true },
      type: "ask-chatbot",
      searchEngine: "chatgpt",
    },
    {
      id: "fix",
      name: "Fix grammar",
      triggers: ["fix"],
      phrase: "Fix grammar: {{phrase}}",
      detectionStrategy: { place: "both", shouldRequireSpace: true },
      type: "ask-chatbot",
      searchEngine: "chatgpt",
    },
  ],
  targetHandles: [],
  sourceHandles: [{ id: "success" }],
};
