import React from 'react';
import { Link } from 'react-router-dom';
import { useDiet } from '../context/DietContext';
import { User, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function UserSelection() {
  const { users } = useDiet();

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-stone-800 mb-2 tracking-tight">Diet Control</h1>
          <p className="text-stone-500">Selecione seu perfil para continuar</p>
        </div>

        <div className="grid gap-4">
          {users.map((user) => (
            <Link 
              key={user.userId} 
              to={`/dashboard/${user.userId}`}
              className="group relative overflow-hidden bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-stone-200"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform duration-300">
                    <User size={24} />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-stone-800">{user.userName}</h2>
                    <p className="text-sm text-stone-500">Ver plano alimentar</p>
                  </div>
                </div>
                <ArrowRight className="text-stone-300 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all duration-300" />
              </div>
            </Link>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
