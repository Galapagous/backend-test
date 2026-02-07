export class SlugGenerator {
  /**
   * Generate URL-friendly slug from title
   */
  static generate(title: string): string {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "") // Remove special chars
      .replace(/\s+/g, "-") // Replace spaces with hyphens
      .replace(/-+/g, "-") // Replace multiple hyphens with single
      .replace(/^-+|-+$/g, ""); // Remove leading/trailing hyphens
  }

  /**
   * Generate unique slug by appending number if needed
   */
  static async generateUnique(
    title: string,
    checkUniqueness: (slug: string) => Promise<boolean>,
    // excludeId?: string,
  ): Promise<string> {
    let slug = this.generate(title);
    let counter = 1;
    let isUnique = await checkUniqueness(slug);

    while (!isUnique) {
      slug = `${this.generate(title)}-${counter}`;
      isUnique = await checkUniqueness(slug);
      counter++;
    }

    return slug;
  }
}
