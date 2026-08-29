declare module "gray-matter" {
  interface GrayMatterFile<T = Record<string, unknown>> {
    content: string;
    data: T;
    isEmpty: boolean;
    excerpt?: string;
  }

  interface Options<T = Record<string, unknown>> {
    excerpt?: boolean | ((file: GrayMatterFile<T>) => string);
    // 必要に応じてオプションを追加
  }

  function grayMatter<T = Record<string, unknown>>(
    input: string,
    options?: Options<T>
  ): GrayMatterFile<T>;

  export = grayMatter;
}
