/** Parse code rather than deleting comment-like text inside strings or regexes. */
export async function minifyCode(source: string, language: "JS" | "CSS"): Promise<string> {
  if (!source.trim()) return "";
  if (language === "CSS") {
    const { minify } = await import("csso");
    return minify(source, { restructure: false }).css;
  }
  const { minify } = await import("terser");
  const result = await minify(source, {
    compress: false,
    mangle: false,
    format: { comments: false },
  });
  return result.code ?? "";
}