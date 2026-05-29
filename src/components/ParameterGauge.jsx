import React from 'react';

export default function ParameterGauge({ label, value, type }) {
  const getConfig = () => {
    switch (type) {
      case 'ph':
        return {
          min: 6.0,
          max: 8.5,
          idealMin: 7.2,
          idealMax: 7.6,
          unit: '',
          format: (v) => v.toFixed(1),
          getStatus: (v) => {
            if (v < 7.2) return { text: 'Baixo (Ácido)', status: 'critico' };
            if (v > 7.6) return { text: 'Alto (Alcalino)', status: 'critico' };
            return { text: 'Ideal (Neutro)', status: 'ideal' };
          }
        };
      case 'cloro':
        return {
          min: 0.0,
          max: 5.0,
          idealMin: 1.0,
          idealMax: 3.0,
          unit: ' ppm',
          format: (v) => v.toFixed(1),
          getStatus: (v) => {
            if (v < 1.0) return { text: 'Baixo (Insuficiente)', status: 'critico' };
            if (v > 3.0) return { text: 'Alto (Excesso)', status: 'alerta' };
            return { text: 'Ideal', status: 'ideal' };
          }
        };
      case 'alcalinidade':
        return {
          min: 0,
          max: 200,
          idealMin: 80,
          idealMax: 120,
          unit: ' ppm',
          format: (v) => Math.round(v),
          getStatus: (v) => {
            if (v < 80) return { text: 'Baixa (Instável)', status: 'critico' };
            if (v > 120) return { text: 'Alta (Elevada)', status: 'critico' };
            return { text: 'Ideal', status: 'ideal' };
          }
        };
      case 'temperatura':
        return {
          min: 15,
          max: 40,
          idealMin: 26,
          idealMax: 31,
          unit: '°C',
          format: (v) => v ? v.toFixed(0) : '--',
          getStatus: (v) => {
            if (!v) return { text: 'Sem Medição', status: 'normal' };
            if (v < 26) return { text: 'Fria', status: 'alerta' };
            if (v > 31) return { text: 'Quente', status: 'alerta' };
            return { text: 'Agradável', status: 'ideal' };
          }
        };
      default:
        return {
          min: 0,
          max: 100,
          idealMin: 40,
          idealMax: 60,
          unit: '',
          format: (v) => v,
          getStatus: () => ({ text: 'Normal', status: 'ideal' })
        };
    }
  };

  const config = getConfig();
  const val = typeof value === 'string' ? parseFloat(value) : value;
  const isNoValue = val === null || val === undefined || isNaN(val);
  const statusInfo = isNoValue ? { text: 'N/A', status: 'normal' } : config.getStatus(val);
  
  const getPercentage = () => {
    if (isNoValue) return 0;
    const clamped = Math.max(config.min, Math.min(config.max, val));
    return ((clamped - config.min) / (config.max - config.min)) * 100;
  };

  const percentage = getPercentage();
  const radius = 35;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const getStatusColor = () => {
    if (statusInfo.status === 'ideal') return '#06d6a0'; // Accent teal
    if (statusInfo.status === 'alerta') return '#ffb703'; // Warning
    if (statusInfo.status === 'critico') return '#ef233c'; // Danger
    return '#6b859e';
  };

  return (
    <div className="glass-panel p-5 bg-[#0a1424]/40 hover:bg-[#0a1424]/80 flex flex-col items-center text-center group transition-colors duration-300">
      
      {/* Label */}
      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-4">
        {label}
      </span>
      
      {/* Gauge SVG Circle */}
      <div className="relative w-24 h-24 flex items-center justify-center mb-4">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          {/* Círculo de fundo */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            className="stroke-current text-white/[0.03]"
            strokeWidth="7"
            fill="transparent"
          />
          {/* Círculo do valor atual */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            strokeWidth="7"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{
              stroke: getStatusColor(),
              transition: 'stroke-dashoffset 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          />
        </svg>
        
        {/* Valor Central */}
        <div className="absolute flex flex-col items-center justify-center">
          <span className="text-xl font-extrabold text-white font-title leading-none">
            {isNoValue ? '--' : config.format(val)}
            <span className="text-xs font-normal text-slate-400 block mt-0.5">{isNoValue ? '' : config.unit}</span>
          </span>
        </div>
      </div>

      {/* Status Badge */}
      <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider border ${
        statusInfo.status === 'ideal' 
          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25' 
          : statusInfo.status === 'alerta' 
            ? 'bg-amber-500/10 text-amber-400 border-amber-500/25' 
            : 'bg-red-500/10 text-red-400 border-red-500/25'
      }`}>
        {statusInfo.text}
      </span>
      
      {/* Ideal Range Info */}
      <span className="text-[10px] text-slate-500 font-semibold tracking-wide mt-3.5 block leading-none">
        Ideal: {config.format(config.idealMin)}{config.unit} a {config.format(config.idealMax)}{config.unit}
      </span>

    </div>
  );
}
