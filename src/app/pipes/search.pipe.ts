import { Pipe, PipeTransform } from '@angular/core';
import { Recipe } from '../recipe';

@Pipe({
  name: 'search',
})
export class SearchPipe implements PipeTransform {
  transform(recipes: Recipe[], value: string): Recipe[] {
    if (!value) return recipes;
    return recipes.filter((recipe) =>
      recipe.name.toLowerCase().includes(value.toLowerCase())
    );
  }
}
