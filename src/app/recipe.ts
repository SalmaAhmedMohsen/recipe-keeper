export class Recipe {
  constructor(
    public name: string,
    public author: string,
    public ingredients: string,
    public cookTime: number,
    public instructions: string
  ) {}
}
