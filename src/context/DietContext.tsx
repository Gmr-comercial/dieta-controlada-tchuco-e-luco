import React, { createContext, useContext, useState, useEffect } from 'react';
import { USERS, UserDiet, FoodItem, MealCategory, MealOption } from '../data/mockData';

interface DietContextType {
  users: UserDiet[];
  updateUserDiet: (userId: string, newDiet: UserDiet) => void;
  addMealOption: (userId: string, mealId: string, optionName: string) => void;
  addFoodItem: (userId: string, mealId: string, optionId: string, item: FoodItem) => void;
  updateFoodItem: (userId: string, mealId: string, optionId: string, itemId: string, item: FoodItem) => void;
  deleteFoodItem: (userId: string, mealId: string, optionId: string, itemId: string) => void;
  addSubstitute: (userId: string, mealId: string, optionId: string, itemId: string, substitute: FoodItem) => void;
  updateUserName: (userId: string, newName: string) => void;
}

const DietContext = createContext<DietContextType | undefined>(undefined);

export function DietProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<UserDiet[]>(() => {
    const saved = localStorage.getItem('diet_users');
    return saved ? JSON.parse(saved) : USERS;
  });

  useEffect(() => {
    localStorage.setItem('diet_users', JSON.stringify(users));
  }, [users]);

  const updateUserDiet = (userId: string, newDiet: UserDiet) => {
    setUsers(prev => prev.map(u => u.userId === userId ? newDiet : u));
  };

  const updateUserName = (userId: string, newName: string) => {
    setUsers(prev => prev.map(u => u.userId === userId ? { ...u, userName: newName } : u));
  };

  const addMealOption = (userId: string, mealId: string, optionName: string) => {
    setUsers(prev => prev.map(user => {
      if (user.userId !== userId) return user;
      
      const updatedMeals = user.meals.map(meal => {
        if (meal.id !== mealId) return meal;
        
        const newOption: MealOption = {
          id: `opt-${Date.now()}`,
          name: optionName,
          items: []
        };
        
        return { ...meal, options: [...meal.options, newOption] };
      });
      
      return { ...user, meals: updatedMeals };
    }));
  };

  const addFoodItem = (userId: string, mealId: string, optionId: string, item: FoodItem) => {
    setUsers(prev => prev.map(user => {
      if (user.userId !== userId) return user;
      
      const updatedMeals = user.meals.map(meal => {
        if (meal.id !== mealId) return meal;
        
        const updatedOptions = meal.options.map(option => {
          if (option.id !== optionId) return option;
          return { ...option, items: [...option.items, item] };
        });
        
        return { ...meal, options: updatedOptions };
      });
      
      return { ...user, meals: updatedMeals };
    }));
  };

  const updateFoodItem = (userId: string, mealId: string, optionId: string, itemId: string, newItem: FoodItem) => {
    setUsers(prev => prev.map(user => {
      if (user.userId !== userId) return user;
      
      const updatedMeals = user.meals.map(meal => {
        if (meal.id !== mealId) return meal;
        
        const updatedOptions = meal.options.map(option => {
          if (option.id !== optionId) return option;
          
          const updatedItems = option.items.map(item => {
            if (item.id === itemId) return newItem;
            // Also check substitutes if needed, but for now we focus on main items or direct substitutes
            return item;
          });
          
          return { ...option, items: updatedItems };
        });
        
        return { ...meal, options: updatedOptions };
      });
      
      return { ...user, meals: updatedMeals };
    }));
  };

  const deleteFoodItem = (userId: string, mealId: string, optionId: string, itemId: string) => {
    setUsers(prev => prev.map(user => {
      if (user.userId !== userId) return user;
      
      const updatedMeals = user.meals.map(meal => {
        if (meal.id !== mealId) return meal;
        
        const updatedOptions = meal.options.map(option => {
          if (option.id !== optionId) return option;
          return { ...option, items: option.items.filter(item => item.id !== itemId) };
        });
        
        return { ...meal, options: updatedOptions };
      });
      
      return { ...user, meals: updatedMeals };
    }));
  };

  const addSubstitute = (userId: string, mealId: string, optionId: string, itemId: string, substitute: FoodItem) => {
    setUsers(prev => prev.map(user => {
      if (user.userId !== userId) return user;
      
      const updatedMeals = user.meals.map(meal => {
        if (meal.id !== mealId) return meal;
        
        const updatedOptions = meal.options.map(option => {
          if (option.id !== optionId) return option;
          
          const updatedItems = option.items.map(item => {
            if (item.id !== itemId) return item;
            
            return {
              ...item,
              substitutes: [...(item.substitutes || []), substitute]
            };
          });
          
          return { ...option, items: updatedItems };
        });
        
        return { ...meal, options: updatedOptions };
      });
      
      return { ...user, meals: updatedMeals };
    }));
  };

  return (
    <DietContext.Provider value={{ users, updateUserDiet, addMealOption, addFoodItem, updateFoodItem, deleteFoodItem, addSubstitute }}>
      {children}
    </DietContext.Provider>
  );
}

export function useDiet() {
  const context = useContext(DietContext);
  if (context === undefined) {
    throw new Error('useDiet must be used within a DietProvider');
  }
  return context;
}
