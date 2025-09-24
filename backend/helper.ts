import { Context } from "oak/mod.ts";

export async function getJson<T>(ctx: Context): Promise<T | null> {
  try {
    // Oak v17 way of parsing JSON
    const data = await ctx.request.body.json();
    return data as T;
  } catch {
    return null;
  }
}
