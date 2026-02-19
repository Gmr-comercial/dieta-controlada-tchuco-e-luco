export type Unit = 'g' | 'ml' | 'unit' | 'tbsp' | 'tsp' | 'cup';

export interface FoodItem {
  id: string;
  name: string;
  quantity: number;
  unit: Unit;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  image?: string;
  substitutes?: FoodItem[];
}

export interface MealOption {
  id: string;
  name: string; // e.g., "Opção 1", "Opção Leve"
  items: FoodItem[];
}

export interface MealCategory {
  id: string;
  name: string; // e.g., "Café da Manhã"
  time?: string;
  options: MealOption[];
}

export interface UserDiet {
  userId: string;
  userName: string;
  avatar?: string;
  meals: MealCategory[];
}

export const USERS: UserDiet[] = [
  {
    userId: 'thuco',
    userName: 'Thuco',
    meals: [
      {
        id: 'breakfast',
        name: 'Café da Manhã',
        time: '08:00',
        options: [
          {
            id: 'opt1',
            name: 'Padrão',
            items: [
              {
                id: 'banana',
                name: 'Banana Prata',
                quantity: 1,
                unit: 'unit',
                calories: 89,
                protein: 1.1,
                carbs: 22.8,
                fat: 0.3,
                substitutes: [
                  { id: 'apple', name: 'Maçã', quantity: 1, unit: 'unit', calories: 95, protein: 0.5, carbs: 25, fat: 0.3 },
                  { id: 'papaya', name: 'Mamão Papaia', quantity: 0.5, unit: 'unit', calories: 60, protein: 0.6, carbs: 15, fat: 0.1 },
                ],
              },
              {
                id: 'oats',
                name: 'Aveia em Flocos',
                quantity: 30,
                unit: 'g',
                calories: 110,
                protein: 4.0,
                carbs: 17.0,
                fat: 2.0,
                substitutes: [
                  { id: 'granola', name: 'Granola sem açúcar', quantity: 25, unit: 'g', calories: 120, protein: 3.0, carbs: 20.0, fat: 4.0 },
                  { id: 'chia', name: 'Semente de Chia', quantity: 15, unit: 'g', calories: 70, protein: 2.5, carbs: 6.0, fat: 4.5 },
                ],
              },
              {
                id: 'milk',
                name: 'Leite Desnatado',
                quantity: 200,
                unit: 'ml',
                calories: 70,
                protein: 6.0,
                carbs: 10.0,
                fat: 0.0,
                substitutes: [
                  { id: 'yogurt', name: 'Iogurte Natural', quantity: 170, unit: 'g', calories: 90, protein: 6.0, carbs: 12.0, fat: 3.0 },
                  { id: 'soymilk', name: 'Leite de Soja', quantity: 200, unit: 'ml', calories: 80, protein: 7.0, carbs: 4.0, fat: 4.0 },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'lunch',
        name: 'Almoço',
        time: '12:30',
        options: [
          {
            id: 'opt1',
            name: 'Completo',
            items: [
              {
                id: 'chicken',
                name: 'Peito de Frango Grelhado',
                quantity: 150,
                unit: 'g',
                calories: 240,
                protein: 46.0,
                carbs: 0.0,
                fat: 5.0,
                substitutes: [
                  { id: 'fish', name: 'Filé de Tilápia', quantity: 150, unit: 'g', calories: 190, protein: 39.0, carbs: 0.0, fat: 2.5 },
                  { id: 'beef', name: 'Patinho Moído', quantity: 120, unit: 'g', calories: 250, protein: 36.0, carbs: 0.0, fat: 10.0 },
                ],
              },
              {
                id: 'rice',
                name: 'Arroz Integral',
                quantity: 100,
                unit: 'g',
                calories: 110,
                protein: 2.6,
                carbs: 23.0,
                fat: 0.9,
                substitutes: [
                  { id: 'potato', name: 'Batata Doce', quantity: 120, unit: 'g', calories: 100, protein: 1.6, carbs: 24.0, fat: 0.1 },
                  { id: 'pasta', name: 'Macarrão Integral', quantity: 80, unit: 'g', calories: 120, protein: 4.0, carbs: 25.0, fat: 0.5 },
                ],
              },
              {
                id: 'beans',
                name: 'Feijão Carioca',
                quantity: 1,
                unit: 'cup', // concha
                calories: 90,
                protein: 6.0,
                carbs: 16.0,
                fat: 0.5,
                substitutes: [
                  { id: 'lentils', name: 'Lentilha', quantity: 1, unit: 'cup', calories: 100, protein: 7.0, carbs: 17.0, fat: 0.4 },
                  { id: 'chickpeas', name: 'Grão de Bico', quantity: 1, unit: 'cup', calories: 120, protein: 6.0, carbs: 20.0, fat: 2.0 },
                ],
              },
              {
                id: 'salad',
                name: 'Salada de Folhas',
                quantity: 1,
                unit: 'unit', // prato
                calories: 20,
                protein: 1.0,
                carbs: 4.0,
                fat: 0.0,
                substitutes: [],
              },
            ],
          },
        ],
      },
      {
        id: 'snack',
        name: 'Lanche da Tarde',
        time: '16:00',
        options: [
          {
            id: 'opt1',
            name: 'Pré-Treino',
            items: [
              {
                id: 'bread',
                name: 'Pão Integral',
                quantity: 2,
                unit: 'unit',
                calories: 140,
                protein: 6.0,
                carbs: 24.0,
                fat: 2.0,
                substitutes: [
                  { id: 'tapioca', name: 'Tapioca', quantity: 60, unit: 'g', calories: 150, protein: 0.0, carbs: 38.0, fat: 0.0 },
                ],
              },
              {
                id: 'cheese',
                name: 'Queijo Minas Frescal',
                quantity: 2,
                unit: 'unit', // fatias
                calories: 120,
                protein: 8.0,
                carbs: 1.0,
                fat: 9.0,
                substitutes: [
                  { id: 'cottage', name: 'Queijo Cottage', quantity: 2, unit: 'tbsp', calories: 50, protein: 6.0, carbs: 1.5, fat: 2.0 },
                  { id: 'ricotta', name: 'Ricota', quantity: 50, unit: 'g', calories: 70, protein: 5.5, carbs: 2.0, fat: 4.0 },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'dinner',
        name: 'Jantar',
        time: '20:00',
        options: [
          {
            id: 'opt1',
            name: 'Low Carb',
            items: [
              {
                id: 'omelet',
                name: 'Omelete (2 ovos)',
                quantity: 1,
                unit: 'unit',
                calories: 180,
                protein: 14.0,
                carbs: 1.0,
                fat: 12.0,
                substitutes: [
                  { id: 'tofu', name: 'Tofu Grelhado', quantity: 150, unit: 'g', calories: 120, protein: 12.0, carbs: 3.0, fat: 6.0 },
                ],
              },
              {
                id: 'vegetables',
                name: 'Legumes no Vapor',
                quantity: 1,
                unit: 'cup',
                calories: 50,
                protein: 2.0,
                carbs: 10.0,
                fat: 0.0,
                substitutes: [],
              },
            ],
          },
        ],
      },
      {
        id: 'supper',
        name: 'Ceia',
        time: '22:30',
        options: [
          {
            id: 'opt1',
            name: 'Leve',
            items: [
              {
                id: 'tea',
                name: 'Chá de Camomila',
                quantity: 1,
                unit: 'cup',
                calories: 0,
                protein: 0,
                carbs: 0,
                fat: 0,
                substitutes: [],
              },
              {
                id: 'nuts',
                name: 'Castanha do Pará',
                quantity: 2,
                unit: 'unit',
                calories: 50,
                protein: 1.0,
                carbs: 1.0,
                fat: 5.0,
                substitutes: [
                  { id: 'walnuts', name: 'Nozes', quantity: 2, unit: 'unit', calories: 50, protein: 1.0, carbs: 1.0, fat: 5.0 },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    userId: 'luco',
    userName: 'Luco',
    meals: [
      {
        id: 'breakfast',
        name: 'Café da Manhã',
        time: '07:30',
        options: [
          {
            id: 'opt1',
            name: 'Proteico',
            items: [
              {
                id: 'eggs',
                name: 'Ovos Mexidos',
                quantity: 3,
                unit: 'unit',
                calories: 210,
                protein: 18.0,
                carbs: 1.5,
                fat: 15.0,
                substitutes: [],
              },
              {
                id: 'coffee',
                name: 'Café Preto',
                quantity: 1,
                unit: 'cup',
                calories: 5,
                protein: 0.0,
                carbs: 1.0,
                fat: 0.0,
                substitutes: [],
              },
            ],
          },
          {
            id: 'opt2',
            name: 'Rápido',
            items: [
              {
                id: 'whey',
                name: 'Whey Protein',
                quantity: 1,
                unit: 'unit', // scoop
                calories: 120,
                protein: 24.0,
                carbs: 3.0,
                fat: 1.5,
                substitutes: [],
              },
              {
                id: 'water',
                name: 'Água',
                quantity: 300,
                unit: 'ml',
                calories: 0,
                protein: 0,
                carbs: 0,
                fat: 0,
                substitutes: [],
              },
            ],
          },
        ],
      },
      {
        id: 'lunch',
        name: 'Almoço',
        time: '13:00',
        options: [
          {
            id: 'opt1',
            name: 'Marmita',
            items: [
              {
                id: 'meat',
                name: 'Carne de Panela',
                quantity: 150,
                unit: 'g',
                calories: 300,
                protein: 38.0,
                carbs: 0.0,
                fat: 15.0,
                substitutes: [
                  { id: 'pork', name: 'Lombo Suíno', quantity: 140, unit: 'g', calories: 280, protein: 35.0, carbs: 0.0, fat: 12.0 },
                ],
              },
              {
                id: 'pumpkin',
                name: 'Purê de Abóbora',
                quantity: 120,
                unit: 'g',
                calories: 80,
                protein: 1.0,
                carbs: 18.0,
                fat: 0.5,
                substitutes: [
                  { id: 'carrot', name: 'Cenoura Cozida', quantity: 120, unit: 'g', calories: 50, protein: 1.0, carbs: 11.0, fat: 0.2 },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'snack',
        name: 'Lanche da Tarde',
        time: '16:30',
        options: [
          {
            id: 'opt1',
            name: 'Fruta',
            items: [
              {
                id: 'apple',
                name: 'Maçã Verde',
                quantity: 1,
                unit: 'unit',
                calories: 80,
                protein: 0.4,
                carbs: 20.0,
                fat: 0.2,
                substitutes: [
                  { id: 'pear', name: 'Pera', quantity: 1, unit: 'unit', calories: 90, protein: 0.6, carbs: 23.0, fat: 0.2 },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'dinner',
        name: 'Jantar',
        time: '19:30',
        options: [
          {
            id: 'opt1',
            name: 'Salada Completa',
            items: [
              {
                id: 'tuna',
                name: 'Atum em Água',
                quantity: 1,
                unit: 'unit', // lata
                calories: 150,
                protein: 32.0,
                carbs: 0.0,
                fat: 1.0,
                substitutes: [
                  { id: 'sardine', name: 'Sardinha', quantity: 1, unit: 'unit', calories: 180, protein: 22.0, carbs: 0.0, fat: 10.0 },
                ],
              },
              {
                id: 'mix',
                name: 'Mix de Folhas',
                quantity: 1,
                unit: 'unit', // bowl
                calories: 30,
                protein: 2.0,
                carbs: 5.0,
                fat: 0.0,
                substitutes: [],
              },
            ],
          },
        ],
      },
      {
        id: 'supper',
        name: 'Ceia',
        time: '23:00',
        options: [
          {
            id: 'opt1',
            name: 'Proteína Noturna',
            items: [
              {
                id: 'casein',
                name: 'Caseína',
                quantity: 1,
                unit: 'unit', // scoop
                calories: 110,
                protein: 24.0,
                carbs: 3.0,
                fat: 0.5,
                substitutes: [
                  { id: 'albumin', name: 'Albumina', quantity: 20, unit: 'g', calories: 80, protein: 16.0, carbs: 1.0, fat: 0.0 },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];
