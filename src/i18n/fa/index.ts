import { commonMessages } from "./common";
import { homeMessages } from "./home";
import { layoutMessages } from "./layout";

export const faMessages = {
  common: commonMessages,
  layout: layoutMessages,
  home: homeMessages,
} as const;

type WidenMessages<T> = T extends (...args: infer Args) => unknown
  ? (...args: Args) => string
  : T extends string
    ? string
    : T extends readonly (infer Item)[]
      ? readonly WidenMessages<Item>[]
      : T extends object
        ? { readonly [Key in keyof T]: WidenMessages<T[Key]> }
        : T;

// Future locale dictionaries can use `satisfies Messages` to verify the same shape.
export type Messages = WidenMessages<typeof faMessages>;
