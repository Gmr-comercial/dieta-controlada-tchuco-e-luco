import React, { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { useDiet } from '../context/DietContext';
import { MealCategory, FoodItem, Unit } from '../data/mockData';
import { ChevronLeft, Clock, Flame, Repeat, CheckCircle2, Circle, Plus, Edit2, X, Save, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function Dashboard() {
  const { userId } = useParams();
  const { users, updateUserName } = useDiet();
  const user = users.find((u) => u.userId === userId);
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState('');

  // State to track selected option for each meal
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});

  // Initialize selected options if not set
  React.useEffect(() => {
    if (user) {
      const initialOptions: Record<string, string> = {};
      user.meals.forEach(meal => {
        if (!selectedOptions[meal.id] && meal.options.length > 0) {
          initialOptions[meal.id] = meal.options[0].id;
        }
      });
      if (Object.keys(initialOptions).length > 0) {
        setSelectedOptions(prev => ({ ...prev, ...initialOptions }));
      }
    }
  }, [user, selectedOptions]);

  if (!user) {
    return <Navigate to="/" replace />;
  }

  const handleNameSave = () => {
    if (tempName.trim()) {
      updateUserName(user.userId, tempName);
      setIsEditingName(false);
    }
  };

  const startEditingName = () => {
    setTempName(user.userName);
    setIsEditingName(true);
  };

  // Calculate Daily Totals
  const dailyTotals = user.meals.reduce((acc, meal) => {
    const selectedOptionId = selectedOptions[meal.id];
    const option = meal.options.find(opt => opt.id === selectedOptionId) || meal.options[0];
    
    if (!option) return acc;

    const optionTotals = option.items.reduce((optAcc, item) => ({
      calories: optAcc.calories + (item.calories || 0),
      protein: optAcc.protein + (item.protein || 0),
      carbs: optAcc.carbs + (item.carbs || 0),
      fat: optAcc.fat + (item.fat || 0),
    }), { calories: 0, protein: 0, carbs: 0, fat: 0 });

    return {
      calories: acc.calories + optionTotals.calories,
      protein: acc.protein + optionTotals.protein,
      carbs: acc.carbs + optionTotals.carbs,
      fat: acc.fat + optionTotals.fat,
    };
  }, { calories: 0, protein: 0, carbs: 0, fat: 0 });

  return (
    <div className="min-h-screen bg-stone-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link 
            to="/" 
            className="flex items-center gap-2 text-stone-500 hover:text-stone-800 transition-colors"
          >
            <ChevronLeft size={20} />
            <span className="font-medium">Trocar usuário</span>
          </Link>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-xs text-stone-400 font-medium uppercase tracking-wider">Dieta de</p>
              {isEditingName ? (
                <div className="flex items-center gap-1">
                  <input 
                    type="text" 
                    value={tempName}
                    onChange={(e) => setTempName(e.target.value)}
                    className="text-sm font-bold text-stone-800 border-b border-emerald-500 focus:outline-none w-24 text-right"
                    autoFocus
                    onBlur={handleNameSave}
                    onKeyDown={(e) => e.key === 'Enter' && handleNameSave()}
                  />
                  <button onClick={handleNameSave} className="text-emerald-600"><CheckCircle2 size={14} /></button>
                </div>
              ) : (
                <div className="flex items-center gap-2 justify-end group cursor-pointer" onClick={startEditingName}>
                  <h1 className="text-lg font-bold text-stone-800 leading-none">{user.userName}</h1>
                  <Edit2 size={12} className="text-stone-300 group-hover:text-stone-500 transition-colors" />
                </div>
              )}
            </div>
            <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-700 font-bold">
              {user.userName.charAt(0)}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 py-8 space-y-8">
        
        {/* Daily Summary Card */}
        <motion.section 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-stone-900 rounded-2xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <div className="p-1.5 bg-emerald-500/20 rounded-lg">
                <Flame size={18} className="text-emerald-400" />
              </div>
              Resumo Diário
            </h2>
            <div className="text-right">
              <span className="text-3xl font-bold tracking-tight">{dailyTotals.calories.toFixed(0)}</span>
              <span className="text-sm text-stone-400 ml-1">kcal</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-stone-800/50 rounded-xl p-4 border border-stone-700/50">
              <p className="text-xs text-stone-400 uppercase font-bold mb-1">Proteínas</p>
              <p className="text-2xl font-bold text-emerald-400">{dailyTotals.protein.toFixed(1)}g</p>
            </div>
            <div className="bg-stone-800/50 rounded-xl p-4 border border-stone-700/50">
              <p className="text-xs text-stone-400 uppercase font-bold mb-1">Carboidratos</p>
              <p className="text-2xl font-bold text-blue-400">{dailyTotals.carbs.toFixed(1)}g</p>
            </div>
            <div className="bg-stone-800/50 rounded-xl p-4 border border-stone-700/50">
              <p className="text-xs text-stone-400 uppercase font-bold mb-1">Gorduras</p>
              <p className="text-2xl font-bold text-yellow-400">{dailyTotals.fat.toFixed(1)}g</p>
            </div>
          </div>
        </motion.section>

        {/* Meals List */}
        <section>
          <h2 className="text-2xl font-bold text-stone-800 mb-6">Refeições</h2>
          <div className="space-y-6">
            {user.meals.map((meal, index) => (
              <MealCard 
                key={meal.id} 
                meal={meal} 
                index={index} 
                userId={user.userId}
                selectedOptionId={selectedOptions[meal.id] || meal.options[0]?.id}
                onSelectOption={(optId) => setSelectedOptions(prev => ({ ...prev, [meal.id]: optId }))}
              />
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}

interface MealCardProps {
  meal: MealCategory;
  index: number;
  userId: string;
  selectedOptionId: string;
  onSelectOption: (id: string) => void;
}

const MealCard: React.FC<MealCardProps> = ({ meal, index, userId, selectedOptionId, onSelectOption }) => {
  const { addMealOption, addFoodItem } = useDiet();
  const selectedOption = meal.options.find(opt => opt.id === selectedOptionId) || meal.options[0];
  const [isAddingOption, setIsAddingOption] = useState(false);
  const [newOptionName, setNewOptionName] = useState('');
  const [isAddingFood, setIsAddingFood] = useState(false);

  // Calculate total macros for the selected option
  const totals = selectedOption.items.reduce((acc, item) => ({
    calories: acc.calories + (item.calories || 0),
    protein: acc.protein + (item.protein || 0),
    carbs: acc.carbs + (item.carbs || 0),
    fat: acc.fat + (item.fat || 0),
  }), { calories: 0, protein: 0, carbs: 0, fat: 0 });

  const handleAddOption = () => {
    if (newOptionName.trim()) {
      addMealOption(userId, meal.id, newOptionName);
      setNewOptionName('');
      setIsAddingOption(false);
    }
  };

  const handleAddFood = (newItem: FoodItem) => {
    addFoodItem(userId, meal.id, selectedOption.id, newItem);
    setIsAddingFood(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden transition-all duration-300"
    >
      {/* Meal Header */}
      <div className="p-5 border-b border-stone-100 flex items-center justify-between bg-stone-50/50">
        <div className="flex items-center gap-3">
          <div className="bg-white p-2 rounded-lg shadow-sm border border-stone-100 text-stone-600">
            <Clock size={18} />
          </div>
          <div>
            <h3 className="font-bold text-stone-800 text-lg">{meal.name}</h3>
            <span className="text-sm text-stone-500 font-medium">{meal.time}</span>
          </div>
        </div>
      </div>

      {/* Options Selector */}
      <div className="px-5 pt-4 flex gap-2 overflow-x-auto pb-2 scrollbar-hide items-center">
        {meal.options.map((option) => (
          <button
            key={option.id}
            onClick={() => onSelectOption(option.id)}
            className={cn(
              "px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide whitespace-nowrap transition-colors",
              selectedOptionId === option.id
                ? "bg-stone-800 text-white"
                : "bg-stone-100 text-stone-500 hover:bg-stone-200"
            )}
          >
            {option.name}
          </button>
        ))}
        
        {isAddingOption ? (
          <div className="flex items-center gap-1 bg-stone-100 rounded-full px-2 py-0.5">
            <input 
              type="text" 
              value={newOptionName}
              onChange={(e) => setNewOptionName(e.target.value)}
              className="bg-transparent border-none text-xs w-20 focus:outline-none"
              placeholder="Nome..."
              autoFocus
              onKeyDown={(e) => e.key === 'Enter' && handleAddOption()}
            />
            <button onClick={handleAddOption} className="text-emerald-600 hover:text-emerald-700"><CheckCircle2 size={14} /></button>
            <button onClick={() => setIsAddingOption(false)} className="text-red-500 hover:text-red-600"><X size={14} /></button>
          </div>
        ) : (
          <button 
            onClick={() => setIsAddingOption(true)}
            className="px-2 py-1 rounded-full bg-stone-100 text-stone-400 hover:bg-stone-200 hover:text-stone-600 transition-colors"
          >
            <Plus size={14} />
          </button>
        )}
      </div>

      {/* Macros Summary */}
      <div className="px-5 py-2 flex gap-4 text-xs text-stone-500 border-b border-stone-50">
        <span className="flex items-center gap-1"><Flame size={12} className="text-orange-400" /> {totals.calories.toFixed(0)} kcal</span>
        <span className="font-medium text-stone-400">|</span>
        <span>P: {totals.protein.toFixed(1)}g</span>
        <span>C: {totals.carbs.toFixed(1)}g</span>
        <span>G: {totals.fat.toFixed(1)}g</span>
      </div>

      {/* Food Items List */}
      <div className="p-5 space-y-3">
        {selectedOption.items.map((item) => (
          <FoodItemRow 
            key={item.id} 
            item={item} 
            userId={userId} 
            mealId={meal.id} 
            optionId={selectedOption.id} 
          />
        ))}

        <button 
          onClick={() => setIsAddingFood(true)}
          className="w-full py-2 border border-dashed border-stone-300 rounded-xl text-stone-400 text-sm hover:border-emerald-300 hover:text-emerald-600 hover:bg-emerald-50 transition-colors flex items-center justify-center gap-2"
        >
          <Plus size={16} /> Adicionar Alimento
        </button>
      </div>

      {/* Add Food Modal */}
      <FoodEditorModal 
        isOpen={isAddingFood} 
        onClose={() => setIsAddingFood(false)} 
        onSave={handleAddFood} 
      />
    </motion.div>
  );
};

interface FoodItemRowProps {
  item: FoodItem;
  userId: string;
  mealId: string;
  optionId: string;
}

const FoodItemRow: React.FC<FoodItemRowProps> = ({ item, userId, mealId, optionId }) => {
  const { updateFoodItem, deleteFoodItem, addSubstitute } = useDiet();
  const [currentItem, setCurrentItem] = useState(item);
  const [isSubstituteModalOpen, setIsSubstituteModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddingSubstitute, setIsAddingSubstitute] = useState(false);

  useEffect(() => {
    setCurrentItem(item);
  }, [item]);

  const hasSubstitutes = item.substitutes && item.substitutes.length > 0;

  const handleSubstituteSelect = (newItem: FoodItem) => {
    setCurrentItem(newItem);
    setIsSubstituteModalOpen(false);
  };

  const handleSaveEdit = (updatedItem: FoodItem) => {
    updateFoodItem(userId, mealId, optionId, item.id, updatedItem);
    setIsEditModalOpen(false);
  };

  const handleDelete = () => {
    if (confirm('Tem certeza que deseja remover este alimento?')) {
      deleteFoodItem(userId, mealId, optionId, item.id);
    }
  };

  const handleAddSubstitute = (newSubstitute: FoodItem) => {
    addSubstitute(userId, mealId, optionId, item.id, newSubstitute);
    setIsAddingSubstitute(false);
    setIsSubstituteModalOpen(true); // Re-open substitute modal to see the new item
  };

  return (
    <>
      <div className="group relative">
        <div 
          className={cn(
            "flex items-center justify-between p-3 rounded-xl border border-stone-100 bg-stone-50/30 hover:bg-stone-50 transition-colors",
            hasSubstitutes && "cursor-pointer hover:border-emerald-200 hover:bg-emerald-50/30"
          )}
        >
          <div 
            className="flex items-center gap-3 flex-1"
            onClick={() => setIsSubstituteModalOpen(true)}
          >
            {/* Icon/Image Placeholder */}
            <div className="w-10 h-10 rounded-lg bg-white border border-stone-100 flex items-center justify-center text-stone-400 shadow-sm">
              <span className="text-xs font-bold">{currentItem.name.charAt(0)}</span>
            </div>
            
            <div>
              <p className="font-medium text-stone-800 flex items-center gap-2">
                {currentItem.name}
                <Repeat size={12} className="text-stone-400 group-hover:text-emerald-500 transition-colors" />
              </p>
              <p className="text-sm text-stone-500">
                {currentItem.quantity} <span className="text-xs uppercase">{currentItem.unit}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {currentItem.calories && (
              <div className="hidden sm:flex flex-col items-end text-xs text-stone-400">
                 <span className="font-medium text-stone-600">{currentItem.calories} kcal</span>
                 <span className="scale-90">P:{currentItem.protein} C:{currentItem.carbs} G:{currentItem.fat}</span>
              </div>
            )}
            
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={() => setIsEditModalOpen(true)}
                className="p-1.5 text-stone-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-md"
              >
                <Edit2 size={14} />
              </button>
              <button 
                onClick={handleDelete}
                className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-md"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Substitution Modal */}
      <AnimatePresence>
        {isSubstituteModalOpen && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSubstituteModalOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-6 bg-stone-50 border-b border-stone-100">
                <h3 className="text-lg font-bold text-stone-800">Substituir Alimento</h3>
                <p className="text-sm text-stone-500">Escolha uma opção para substituir <b>{item.name}</b></p>
              </div>
              
              <div className="p-4 space-y-2 max-h-[60vh] overflow-y-auto">
                {/* Original Item Option */}
                <button
                  onClick={() => handleSubstituteSelect(item)}
                  className={cn(
                    "w-full flex items-center justify-between p-4 rounded-xl border transition-all",
                    currentItem.id === item.id
                      ? "bg-emerald-50 border-emerald-200 ring-1 ring-emerald-200"
                      : "bg-white border-stone-100 hover:border-stone-300"
                  )}
                >
                  <div className="text-left">
                    <p className="font-bold text-stone-800">{item.name} (Original)</p>
                    <p className="text-sm text-stone-500">{item.quantity} {item.unit} - {item.calories}kcal</p>
                  </div>
                  {currentItem.id === item.id && <CheckCircle2 size={20} className="text-emerald-500" />}
                </button>

                {/* Substitutes */}
                {item.substitutes?.map((sub) => (
                  <button
                    key={sub.id}
                    onClick={() => handleSubstituteSelect(sub)}
                    className={cn(
                      "w-full flex items-center justify-between p-4 rounded-xl border transition-all",
                      currentItem.id === sub.id
                        ? "bg-emerald-50 border-emerald-200 ring-1 ring-emerald-200"
                        : "bg-white border-stone-100 hover:border-stone-300"
                    )}
                  >
                    <div className="text-left">
                      <p className="font-bold text-stone-800">{sub.name}</p>
                      <p className="text-sm text-stone-500">{sub.quantity} {sub.unit} - {sub.calories}kcal</p>
                    </div>
                    {currentItem.id === sub.id && <CheckCircle2 size={20} className="text-emerald-500" />}
                  </button>
                ))}

                <button 
                  onClick={() => {
                    setIsSubstituteModalOpen(false);
                    setIsAddingSubstitute(true);
                  }}
                  className="w-full py-3 border border-dashed border-stone-300 rounded-xl text-stone-400 text-sm hover:border-emerald-300 hover:text-emerald-600 hover:bg-emerald-50 transition-colors flex items-center justify-center gap-2"
                >
                  <Plus size={16} /> Adicionar Nova Opção
                </button>
              </div>
              
              <div className="p-4 bg-stone-50 border-t border-stone-100">
                <button 
                  onClick={() => setIsSubstituteModalOpen(false)}
                  className="w-full py-3 rounded-xl font-bold text-stone-600 hover:bg-stone-200 transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit Modal */}
      <FoodEditorModal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
        initialData={item}
        onSave={handleSaveEdit}
      />

      {/* Add Substitute Modal */}
      <FoodEditorModal 
        isOpen={isAddingSubstitute} 
        onClose={() => setIsAddingSubstitute(false)} 
        onSave={handleAddSubstitute}
      />
    </>
  );
};

interface FoodEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: FoodItem;
  onSave: (item: FoodItem) => void;
}

const FoodEditorModal: React.FC<FoodEditorModalProps> = ({ isOpen, onClose, initialData, onSave }) => {
  const [formData, setFormData] = useState<FoodItem>(initialData || {
    id: '',
    name: '',
    quantity: 0,
    unit: 'g',
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    substitutes: []
  });

  useEffect(() => {
    if (isOpen) {
      setFormData(initialData || {
        id: `food-${Date.now()}`,
        name: '',
        quantity: 0,
        unit: 'g',
        calories: 0,
        protein: 0,
        carbs: 0,
        fat: 0,
        substitutes: []
      });
    }
  }, [isOpen, initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'name' || name === 'unit' ? value : Number(value)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="relative w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden"
          >
            <div className="p-5 border-b border-stone-100 flex justify-between items-center">
              <h3 className="text-lg font-bold text-stone-800">
                {initialData ? 'Editar Alimento' : 'Novo Alimento'}
              </h3>
              <button onClick={onClose} className="text-stone-400 hover:text-stone-600">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Nome do Alimento</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full p-2 rounded-lg border border-stone-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                  placeholder="Ex: Arroz Branco"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Quantidade</label>
                  <input 
                    type="number" 
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    required
                    className="w-full p-2 rounded-lg border border-stone-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Unidade</label>
                  <select 
                    name="unit"
                    value={formData.unit}
                    onChange={handleChange}
                    className="w-full p-2 rounded-lg border border-stone-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none bg-white"
                  >
                    <option value="g">Gramas (g)</option>
                    <option value="ml">Mililitros (ml)</option>
                    <option value="unit">Unidade</option>
                    <option value="tbsp">Colher de Sopa</option>
                    <option value="cup">Xícara</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-stone-500 uppercase mb-1">Kcal</label>
                  <input 
                    type="number" 
                    name="calories"
                    value={formData.calories}
                    onChange={handleChange}
                    className="w-full p-2 rounded-lg border border-stone-200 focus:border-emerald-500 outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-stone-500 uppercase mb-1">Prot (g)</label>
                  <input 
                    type="number" 
                    name="protein"
                    value={formData.protein}
                    onChange={handleChange}
                    className="w-full p-2 rounded-lg border border-stone-200 focus:border-emerald-500 outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-stone-500 uppercase mb-1">Carb (g)</label>
                  <input 
                    type="number" 
                    name="carbs"
                    value={formData.carbs}
                    onChange={handleChange}
                    className="w-full p-2 rounded-lg border border-stone-200 focus:border-emerald-500 outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-stone-500 uppercase mb-1">Gord (g)</label>
                  <input 
                    type="number" 
                    name="fat"
                    value={formData.fat}
                    onChange={handleChange}
                    className="w-full p-2 rounded-lg border border-stone-200 focus:border-emerald-500 outline-none text-sm"
                  />
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-2.5 rounded-xl font-bold text-stone-500 hover:bg-stone-100 transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl font-bold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200"
                >
                  Salvar
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
