import Typograf from "typograf";

const tp = new Typograf({ locale: ["ru", "en-US"] });

export const t = (text: string) => tp.execute(text);
