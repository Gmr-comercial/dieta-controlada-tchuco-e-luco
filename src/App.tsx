import React, { useState, useMemo } from 'react';
import { Calculator, TrendingUp, Users, Calendar, CheckCircle, DollarSign, Percent } from 'lucide-react';

export default function App() {
  // Inputs
  const [investment, setInvestment] = useState(2000);
  const [cpl, setCpl] = useState(25);
  const [ticket, setTicket] = useState(5000);
  
  const [leadToApptRate, setLeadToApptRate] = useState(30);
  const [apptToShowRate, setApptToShowRate] = useState(30);
  const [showToSaleRate, setShowToSaleRate] = useState(50);

  // Calculations
  const leads = useMemo(() => {
    return cpl > 0 ? investment / cpl : 0;
  }, [investment, cpl]);

  const appointments = useMemo(() => {
    return leads * (leadToApptRate / 100);
  }, [leads, leadToApptRate]);

  const shows = useMemo(() => {
    return appointments * (apptToShowRate / 100);
  }, [appointments, apptToShowRate]);

  const sales = useMemo(() => {
    return shows * (showToSaleRate / 100);
  }, [shows, showToSaleRate]);

  const revenue = useMemo(() => {
    return Math.round(sales) * ticket;
  }, [sales, ticket]);

  const roas = useMemo(() => {
    return investment > 0 ? revenue / investment : 0;
  }, [revenue, investment]);

  // Formatters
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 }).format(value);
  };

  return (
    <div className="min-h-screen bg-gabana-white font-sans text-stone-800 selection:bg-gabana-light selection:text-white">
      
      {/* Navbar / Brand Header */}
      <header className="bg-gabana-blue text-white py-6 px-4 md:px-8 shadow-lg">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {/* Logo Placeholder - Text based on manual */}
            <div className="font-black text-3xl tracking-tighter leading-none">
              GABANA
            </div>
            <span className="text-gabana-light text-sm font-medium tracking-widest uppercase ml-2 border-l border-gabana-light pl-2">
              Agência
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold uppercase tracking-wide text-center md:text-right">
            Calculadora da Previsibilidade
          </h1>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 md:p-8 space-y-12">
        
        {/* Section 1: Inputs - Cards Style */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-gabana-blue p-2 rounded-lg text-white">
              <DollarSign size={24} />
            </div>
            <h2 className="text-3xl font-bold text-gabana-blue uppercase tracking-tight">Investimento & Métricas</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <InputCard 
              label="Investimento de Mídia" 
              value={investment} 
              onChange={setInvestment} 
              prefix="R$" 
              helper="Quanto você vai investir em anúncios?"
            />
            <InputCard 
              label="Custo por Lead (CPL)" 
              value={cpl} 
              onChange={setCpl} 
              prefix="R$" 
              helper="Custo médio para adquirir um lead."
            />
            <InputCard 
              label="Ticket Médio" 
              value={ticket} 
              onChange={setTicket} 
              prefix="R$" 
              helper="Valor médio de venda do seu produto/serviço."
            />
          </div>
        </section>

        {/* Section 2: Funnel Visualization */}
        <section className="bg-stone-50 rounded-3xl p-6 md:p-10 border border-stone-100 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-gabana-blue p-2 rounded-lg text-white">
              <TrendingUp size={24} />
            </div>
            <h2 className="text-3xl font-bold text-gabana-blue uppercase tracking-tight">Funil de Vendas</h2>
          </div>

          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden lg:block absolute left-[16%] top-1/2 w-[68%] h-1 bg-gabana-light/20 -translate-y-1/2 z-0 rounded-full"></div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative z-10">
              
              {/* Step 1: Leads */}
              <FunnelStep 
                icon={<Users size={24} />}
                label="Leads"
                value={Math.round(leads)}
                color="bg-gabana-blue"
                textColor="text-white"
                rate={leadToApptRate}
                setRate={setLeadToApptRate}
                rateLabel="Conversão para Agendamento"
                isFirst
              />

              {/* Step 2: Agendamentos */}
              <FunnelStep 
                icon={<Calendar size={24} />}
                label="Agendamentos"
                value={Math.round(appointments)}
                color="bg-gabana-light"
                textColor="text-gabana-blue"
                rate={apptToShowRate}
                setRate={setApptToShowRate}
                rateLabel="Taxa de Comparecimento"
              />

              {/* Step 3: Comparecimentos */}
              <FunnelStep 
                icon={<CheckCircle size={24} />}
                label="Comparecimentos"
                value={Math.round(shows)}
                color="bg-white"
                textColor="text-gabana-blue"
                borderColor="border-gabana-light"
                rate={showToSaleRate}
                setRate={setShowToSaleRate}
                rateLabel="Taxa de Fechamento"
              />

              {/* Step 4: Vendas */}
              <div className="flex flex-col h-full">
                <div className="flex-1 bg-gabana-blue text-white rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-xl transform transition-transform hover:scale-105 duration-300 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <DollarSign size={80} />
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-widest mb-2 opacity-80">Vendas</h3>
                  <p className="text-5xl font-black tracking-tighter">{Math.round(sales)}</p>
                  <p className="text-xs mt-2 opacity-70 font-medium">Novos Clientes</p>
                </div>
                {/* Spacer to align with rate inputs */}
                <div className="h-[88px] mt-4 hidden lg:block"></div>
              </div>

            </div>
          </div>
        </section>

        {/* Section 3: Results */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ResultCard 
            label="Faturamento Estimado" 
            value={formatCurrency(revenue)} 
            icon={<DollarSign size={32} />}
            highlight
          />
          <ResultCard 
            label="ROAS (Retorno)" 
            value={`${formatNumber(roas)}x`} 
            icon={<TrendingUp size={32} />}
            subtext={`Para cada R$1 investido, voltam R$${formatNumber(roas)}`}
          />
        </section>

      </main>

      <footer className="bg-stone-900 text-stone-400 py-8 text-center">
        <p className="font-medium">Agência Gabana &copy; {new Date().getFullYear()}</p>
        <p className="text-sm opacity-60 mt-1">Calculadora da Previsibilidade</p>
      </footer>
    </div>
  );
}

// Styled Components

function InputCard({ label, value, onChange, prefix, helper }: any) {
  return (
    <div className="bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-stone-100 hover:border-gabana-light/50 transition-colors group">
      <label className="block text-gabana-blue font-bold text-xs md:text-sm uppercase tracking-wider mb-2 md:mb-3 group-hover:text-gabana-light transition-colors">
        {label}
      </label>
      <div className="relative flex items-center">
        <span className="absolute left-3 md:left-4 text-stone-400 font-bold text-base md:text-lg">{prefix}</span>
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full pl-10 md:pl-12 pr-4 py-3 md:py-4 bg-stone-50 rounded-xl border-2 border-transparent focus:border-gabana-blue focus:bg-white outline-none text-xl md:text-2xl font-black text-stone-800 transition-all placeholder-stone-300"
        />
      </div>
      {helper && <p className="text-xs text-stone-400 mt-2 md:mt-3 font-medium leading-relaxed">{helper}</p>}
    </div>
  );
}

function FunnelStep({ icon, label, value, color, textColor, borderColor, rate, setRate, rateLabel, isFirst }: any) {
  return (
    <div className="flex flex-col h-full relative">
      {/* Metric Card */}
      <div className={`flex-1 rounded-2xl p-4 md:p-6 flex flex-col items-center justify-center text-center shadow-md transition-transform hover:-translate-y-1 duration-300 ${color} ${textColor} ${borderColor ? `border-2 ${borderColor}` : ''}`}>
        <div className="mb-2 md:mb-3 opacity-80 scale-75 md:scale-100">{icon}</div>
        <h3 className="text-xs md:text-sm font-bold uppercase tracking-widest mb-1 opacity-70">{label}</h3>
        <p className="text-3xl md:text-4xl font-black tracking-tight">{value}</p>
      </div>

      {/* Rate Input (Connector) */}
      {!isFirst && (
        <div className="hidden lg:block absolute -left-4 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 bg-white rounded-full p-1 shadow-sm border border-stone-100">
           {/* Arrow icon could go here */}
        </div>
      )}

      {/* Conversion Rate Input */}
      <div className="mt-4 bg-white p-3 md:p-4 rounded-xl border border-stone-100 shadow-sm relative z-10">
        <label className="block text-[10px] md:text-xs font-bold text-stone-400 uppercase mb-1 md:mb-2 text-center">{rateLabel}</label>
        <div className="flex items-center justify-center gap-2">
          <input
            type="number"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-12 md:w-16 text-center font-black text-lg md:text-xl text-gabana-blue border-b-2 border-gabana-light/30 focus:border-gabana-blue outline-none bg-transparent transition-colors"
          />
          <span className="text-gabana-blue font-bold text-base md:text-lg">%</span>
        </div>
      </div>
    </div>
  );
}

function ResultCard({ label, value, icon, highlight, subtext }: any) {
  return (
    <div className={`p-5 md:p-8 rounded-2xl md:rounded-3xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg transition-all duration-300 ${highlight ? 'bg-gabana-blue text-white' : 'bg-white text-stone-800 border border-stone-100'}`}>
      <div className="w-full">
        <div className="flex items-center justify-between mb-2 sm:mb-0">
            <h3 className={`text-xs md:text-sm font-bold uppercase tracking-widest mb-1 sm:mb-2 ${highlight ? 'text-gabana-light' : 'text-stone-400'}`}>{label}</h3>
            <div className={`sm:hidden p-2 rounded-xl ${highlight ? 'bg-white/10 text-white' : 'bg-gabana-blue/5 text-gabana-blue'}`}>
                {React.cloneElement(icon, { size: 20 })}
            </div>
        </div>
        <p className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tighter break-words">{value}</p>
        {subtext && <p className="text-xs md:text-sm mt-1 md:mt-2 opacity-60 font-medium">{subtext}</p>}
      </div>
      <div className={`hidden sm:block p-3 md:p-4 rounded-2xl ${highlight ? 'bg-white/10 text-white' : 'bg-gabana-blue/5 text-gabana-blue'}`}>
        {icon}
      </div>
    </div>
  );
}
