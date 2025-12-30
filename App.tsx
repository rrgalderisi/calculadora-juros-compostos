
import React, { useState, useMemo, useCallback } from 'react';
import { Calculator, TrendingUp, Table as TableIcon, HelpCircle, Info, ChevronRight, RefreshCw } from 'lucide-react';
import { calculateCompoundInterest, formatCurrency } from './utils/calculations';
import { SimulationInputs, SimulationSummary, RateType, PeriodType } from './types';
import ResultsDashboard from './components/ResultsDashboard';
import InfoContent from './components/InfoContent';

const App: React.FC = () => {
  const [inputs, setInputs] = useState<SimulationInputs>({
    initialValue: 1000,
    monthlyValue: 100,
    interestRate: 8,
    rateType: 'annual',
    period: 10,
    periodType: 'years'
  });

  const [simulation, setSimulation] = useState<SimulationSummary | null>(null);

  const handleCalculate = useCallback(() => {
    const result = calculateCompoundInterest(inputs);
    setSimulation(result);
    
    // Smooth scroll to results
    const resultsElement = document.getElementById('results-section');
    if (resultsElement) {
      resultsElement.scrollIntoView({ behavior: 'smooth' });
    }
  }, [inputs]);

  const handleClear = () => {
    setInputs({
      initialValue: 0,
      monthlyValue: 0,
      interestRate: 0,
      rateType: 'annual',
      period: 0,
      periodType: 'years'
    });
    setSimulation(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-red-800 text-white py-6 shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-8 h-8" />
            <h1 className="text-2xl font-bold tracking-tight">FinançaMaster</h1>
          </div>
          <p className="hidden md:block text-sm font-medium opacity-90">Simulador de Juros Compostos</p>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto space-y-10">
          
          {/* Hero/Intro */}
          <section className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800">
              O Poder dos Juros Compostos na sua Mão
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              Planeje sua independência financeira, entenda seus investimentos e veja seu dinheiro crescer exponencialmente.
            </p>
          </section>

          {/* Calculator Card */}
          <section className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 border-b border-slate-200 p-4 flex items-center space-x-2">
              <Calculator className="w-5 h-5 text-red-700" />
              <h3 className="font-bold text-slate-700 uppercase tracking-wider text-sm">Simulador de Investimentos</h3>
            </div>
            
            <div className="p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Initial Value */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Valor inicial</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">R$</span>
                  <input 
                    type="number"
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all"
                    placeholder="0,00"
                    value={inputs.initialValue || ''}
                    onChange={(e) => setInputs({...inputs, initialValue: parseFloat(e.target.value) || 0})}
                  />
                </div>
              </div>

              {/* Monthly Value */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Valor mensal</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">R$</span>
                  <input 
                    type="number"
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all"
                    placeholder="0,00"
                    value={inputs.monthlyValue || ''}
                    onChange={(e) => setInputs({...inputs, monthlyValue: parseFloat(e.target.value) || 0})}
                  />
                </div>
              </div>

              {/* Interest Rate */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Taxa de juros</label>
                <div className="flex">
                  <div className="relative flex-grow">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">%</span>
                    <input 
                      type="number"
                      className="w-full pl-8 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-l-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all"
                      placeholder="0.0"
                      step="0.1"
                      value={inputs.interestRate || ''}
                      onChange={(e) => setInputs({...inputs, interestRate: parseFloat(e.target.value) || 0})}
                    />
                  </div>
                  <select 
                    className="bg-slate-100 border border-slate-200 border-l-0 rounded-r-xl px-4 py-3 text-sm font-medium text-slate-600 focus:outline-none focus:ring-2 focus:ring-red-500"
                    value={inputs.rateType}
                    onChange={(e) => setInputs({...inputs, rateType: e.target.value as RateType})}
                  >
                    <option value="annual">anual</option>
                    <option value="monthly">mensal</option>
                  </select>
                </div>
              </div>

              {/* Period */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Período</label>
                <div className="flex">
                  <input 
                    type="number"
                    className="flex-grow px-4 py-3 bg-slate-50 border border-slate-200 rounded-l-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all"
                    placeholder="Tempo"
                    value={inputs.period || ''}
                    onChange={(e) => setInputs({...inputs, period: parseInt(e.target.value) || 0})}
                  />
                  <select 
                    className="bg-slate-100 border border-slate-200 border-l-0 rounded-r-xl px-4 py-3 text-sm font-medium text-slate-600 focus:outline-none focus:ring-2 focus:ring-red-500"
                    value={inputs.periodType}
                    onChange={(e) => setInputs({...inputs, periodType: e.target.value as PeriodType})}
                  >
                    <option value="years">anos</option>
                    <option value="months">meses</option>
                  </select>
                </div>
              </div>

              {/* Actions */}
              <div className="md:col-span-2 flex flex-col md:flex-row items-center justify-between gap-4 mt-4">
                <button 
                  onClick={handleCalculate}
                  className="w-full md:w-auto bg-red-700 hover:bg-red-800 text-white font-bold py-4 px-12 rounded-xl transition-all shadow-lg hover:shadow-red-900/20 active:scale-95 flex items-center justify-center space-x-2"
                >
                  <RefreshCw className="w-5 h-5" />
                  <span>CALCULAR</span>
                </button>
                <div className="flex items-center space-x-6">
                  <button 
                    onClick={handleClear}
                    className="text-slate-500 font-medium hover:text-slate-700 text-sm flex items-center"
                  >
                    Limpar campos
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Results Section */}
          <div id="results-section">
            {simulation && <ResultsDashboard simulation={simulation} />}
          </div>

          {/* Educational Content */}
          <InfoContent />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 mt-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-b border-slate-800 pb-8 mb-8">
            <div className="flex items-center space-x-2 text-white">
              <TrendingUp className="w-6 h-6" />
              <span className="text-xl font-bold">FinançaMaster</span>
            </div>
            <nav className="flex space-x-6 text-sm">
              <a href="#" className="hover:text-white">Calculadora</a>
              <a href="#" className="hover:text-white">Blog</a>
              <a href="#" className="hover:text-white">Sobre nós</a>
              <a href="#" className="hover:text-white">Contato</a>
            </nav>
          </div>
          <div className="text-center text-xs space-y-2">
            <p>© 2024 FinançaMaster. Todos os direitos reservados.</p>
            <p>O simulador é apenas informativo e não representa oferta de investimento ou garantia de rendimento.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
