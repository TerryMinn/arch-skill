import * as z from "zod";


export const AppearanceUpdateSchema = z
  .object({
    theme: z
      .enum(["light", "dark"]),
    language: z
      .enum(["english", "myanmar"]),

    

  })


  export interface AppearanceUpdateType {
 theme: "light" | "dark";
  language: "english" | "myanmar";
}