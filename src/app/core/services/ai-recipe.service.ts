/**
 * ai-recipe.service.ts — Claude API integration for recipe generation
 * Demonstrates: HttpClient, Observables, environment variables, RxJS operators
 */
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, map, retry, catchError, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface GeneratedRecipe {
  id: string;
  name: string;
  description: string;
  ingredients: { name: string; amount: string; unit: string; inPantry: boolean }[];
  steps: string[];
  prepTime: number;  // minutes
  cookTime: number;  // minutes
  servings: number;
  difficulty: 'easy' | 'medium' | 'hard';
  matchScore: number; // 0–100: how many pantry ingredients are used
  nutrition: { calories: number; protein: number; fat: number; carbs: number };
  tags: string[];
}

@Injectable({ providedIn: 'root' })
export class AiRecipeService {
  private http = inject(HttpClient);

  /**
   * Sends current pantry items to Claude and streams back recipe suggestions.
   * Returns an Observable so components can use async pipe (no manual subscribe/unsubscribe).
   */
  generateRecipes(pantryItems: string[], preferences: string[] = []): Observable<GeneratedRecipe[]> {
    const prompt = this.buildPrompt(pantryItems, preferences);

    const body = {
      model: 'claude-opus-4-6',
      max_tokens: 2000,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    };

    return this.http
      .post<any>(`${environment.apiUrl}/messages`, body, {
        headers: new HttpHeaders({
          'Content-Type': 'application/json',
          'x-api-key': environment.anthropicKey,
          'anthropic-version': '2023-06-01',
        }),
      })
      .pipe(
        map(response => this.parseRecipes(response.content[0].text)),
        retry({ count: 2, delay: 1000 }),           // auto-retry on transient errors
        catchError(err => throwError(() => new Error(`Recipe generation failed: ${err.message}`)))
      );
  }

  /** Build a structured prompt for Claude */
  private buildPrompt(items: string[], prefs: string[]): string {
    return `You are a professional chef. Given these pantry ingredients: ${items.join(', ')}.
${prefs.length ? `Dietary preferences: ${prefs.join(', ')}.` : ''}
Generate exactly 3 recipes in valid JSON array format:
[{"id":"r1","name":"...","description":"...","ingredients":[{"name":"...","amount":"...","unit":"...","inPantry":true}],"steps":["..."],"prepTime":10,"cookTime":20,"servings":4,"difficulty":"easy","matchScore":90,"nutrition":{"calories":400,"protein":30,"fat":15,"carbs":40},"tags":["quick"]}]
Return ONLY the JSON array, no other text.`;
  }

  /** Parse the raw Claude response text into typed objects */
  private parseRecipes(text: string): GeneratedRecipe[] {
    try {
      const cleaned = text.replace(/```json|```/g, '').trim();
      return JSON.parse(cleaned);
    } catch {
      return [];
    }
  }
}
