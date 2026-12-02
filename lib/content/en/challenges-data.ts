import type { Challenge } from "../challenges-data";
import type { DeepPartial } from "@/lib/i18n/localize";

// English edition of «تحديات الطاعة». The Arabic evidence (verse or hadith text) stays Arabic in English mode.
export const EN: Record<string, DeepPartial<Challenge>> = {
  "silat-rahim": {
    title: "Keeping family ties",
    intro: "Keep in touch with relatives by asking after them and visiting, and reach out to the one who cut you off.",
    tasks: [
      "Call a relative you have not asked about for a while.",
      "Send a greeting and a prayer to an uncle or aunt.",
      "Ask after a sick or elderly relative.",
      "Visit a relative, or call and speak with your voice instead of typing.",
      "Give a relative a small gift.",
      "Be first to greet a relative you are distant from.",
      "Gather your family for a short call or visit.",
    ],
  },
  "small-sadaqa": {
    title: "A small charity every day",
    intro: "A small amount or a simple kindness each day. A little that lasts is better than a lot that stops.",
    tasks: [
      "Give a small amount in charity, however little.",
      "Feed someone in need or send food to a neighbour.",
      "Give on behalf of a parent or a deceased relative.",
      "Buy a small necessity for a family in need.",
      "Help with water for others or a meal to break a fast.",
      "Give away useful clothes you do not need.",
      "Give in secret so that no one knows.",
    ],
  },
  istighfar: {
    title: "Seeking forgiveness (istighfar)",
    intro: "Ask Allah's forgiveness a fixed number of times each day, as a habit to start or end your day.",
    tasks: [
      "Say istighfar one hundred times through the day.",
      "Start your morning with seventy times.",
      "Seek forgiveness after each obligatory prayer, with presence of heart.",
      "End your day with istighfar before sleep.",
      "Seek forgiveness for yourself, your parents and the believers.",
      "Seek forgiveness in the last part of the night if you can.",
      "Recall one sin, seek forgiveness for it and repent.",
    ],
  },
  "honor-parents": {
    title: "Honouring parents",
    intro: "Kind words, service and prayer for your parents, with one small deed each day.",
    tasks: [
      "Kiss a parent's hand and ask how they are.",
      "Call or visit your parents and listen without interrupting.",
      "Do them a favour before they ask.",
      "Pray for them after every prayer.",
      "Buy them something they like.",
      "Sit and eat with them and speak gently.",
      "Thank them sincerely for what they have given you.",
    ],
  },
};
