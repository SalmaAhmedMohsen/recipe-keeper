import { Component, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { Recipe } from '../recipe';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {
  ngOnInit() {
    const storedRecipes = localStorage.getItem('Recipes');

    if (storedRecipes) {
      this.recipes = JSON.parse(storedRecipes);
    }
  }

  @ViewChildren('recipeCard') recipeCard!: QueryList<ElementRef>;
  recipeName: string = '';
  author: string = '';
  ingredients: string = '';
  cookTime: number = 0;
  instructions: string = '';
  recipes: Recipe[] = [];
  searchTerm: string = '';

  addRecipe() {
    this.recipeName = this.recipeName.trim();
    let isFound: boolean = false;
    for (let recipe of this.recipes) {
      if (recipe.name.toLowerCase() == this.recipeName.toLowerCase()) {
        isFound = true;
      }
    }
    if (!isFound && this.recipeName !== '') {
      this.recipes.push({
        name: this.recipeName,
        author: this.author,
        ingredients: this.ingredients,
        cookTime: this.cookTime,
        instructions: this.instructions,
      });
      setTimeout(() => {
        const lastCard = this.recipeCard.last;
        if (lastCard) {
          lastCard.nativeElement.classList.add('highlight');
          setTimeout(() => {
            lastCard.nativeElement.classList.remove('highlight');
          }, 500);
          lastCard.nativeElement.classList.add('cardColor');
          lastCard.nativeElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }
      });

      localStorage.setItem('Recipes', JSON.stringify(this.recipes));
    } else if (isFound) {
      alert(`Recipe with the same name "${this.recipeName}" already exists`);
    } else if (this.recipeName == '') {
      alert('Recipe name cannot be empty');
    }
    this.emptyAllFields();
  }

  emptyAllFields() {
    this.recipeName = '';
    this.author = '';
    this.ingredients = '';
    this.cookTime = 0;
    this.instructions = '';
  }

  deleteRecipe(recipe: Recipe) {
    this.recipes = this.recipes.filter((el) => el.name != recipe.name);
    localStorage.removeItem('Recipes');
    localStorage.setItem('Recipes', JSON.stringify(this.recipes));
  }

  editingIndex: number | null = null;
  editRecipe(recipe: Recipe) {
    this.editingIndex = this.recipes.indexOf(recipe);
  }

  saveRecipe() {
    this.editingIndex = null;
    localStorage.removeItem('Recipes');
    localStorage.setItem('Recipes', JSON.stringify(this.recipes));
  }
}
