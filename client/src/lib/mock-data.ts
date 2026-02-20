export const mockProfessionals = [
  { 
    id: 'p1', 
    name: 'João Silva', 
    avatar: 'https://i.pravatar.cc/150?u=joao', 
    role: 'Barbeiro Sênior', 
    color: 'bg-blue-500',
    services: ['s1', 's2', 's3', 's4']
  },
  { 
    id: 'p2', 
    name: 'Carlos Mendes', 
    avatar: 'https://i.pravatar.cc/150?u=carlos', 
    role: 'Barbeiro', 
    color: 'bg-emerald-500',
    services: ['s2', 's4']
  },
  { 
    id: 'p3', 
    name: 'Rafael Costa', 
    avatar: 'https://i.pravatar.cc/150?u=rafael', 
    role: 'Barbeiro', 
    color: 'bg-amber-500',
    services: ['s1', 's2', 's3']
  }
];

export const mockServices = [
  { id: 's1', name: 'Corte Clássico', basePrice: 40, baseDuration: 30, description: 'Corte social na tesoura ou máquina' },
  { id: 's2', name: 'Barba Tradicional', basePrice: 30, baseDuration: 30, description: 'Barba com toalha quente e navalha' },
  { id: 's3', name: 'Corte + Barba', basePrice: 65, baseDuration: 60, description: 'Combo completo de cabelo e barba' },
  { id: 's4', name: 'Sobrancelha', basePrice: 20, baseDuration: 15, description: 'Design de sobrancelha na navalha' },
];

export const mockAssignments = [
  { professionalId: 'p1', serviceId: 's1', price: 45, duration: 30 }, // João cobra mais
  { professionalId: 'p1', serviceId: 's2', price: 35, duration: 30 },
  { professionalId: 'p1', serviceId: 's3', price: 75, duration: 60 },
  { professionalId: 'p1', serviceId: 's4', price: 20, duration: 15 },
  
  { professionalId: 'p2', serviceId: 's2', price: 25, duration: 30 }, // Carlos cobra menos
  { professionalId: 'p2', serviceId: 's4', price: 15, duration: 15 },
  
  { professionalId: 'p3', serviceId: 's1', price: 40, duration: 30 },
  { professionalId: 'p3', serviceId: 's2', price: 30, duration: 30 },
  { professionalId: 'p3', serviceId: 's3', price: 65, duration: 60 },
];

const today = new Date();
const currentYear = today.getFullYear();
const currentMonth = today.getMonth();
const currentDate = today.getDate();

export const mockAppointments = [
  {
    id: 'a1',
    clientName: 'Pedro Henrique',
    clientPhone: '(11) 98765-4321',
    professionalId: 'p1',
    serviceId: 's3', // Corte + Barba (60 min)
    startTime: new Date(currentYear, currentMonth, currentDate, 9, 0),
    endTime: new Date(currentYear, currentMonth, currentDate, 10, 0),
    status: 'completed',
    price: 75
  },
  {
    id: 'a2',
    clientName: 'Lucas Almeida',
    clientPhone: '(11) 91234-5678',
    professionalId: 'p1',
    serviceId: 's1', // Corte (30 min)
    startTime: new Date(currentYear, currentMonth, currentDate, 10, 30),
    endTime: new Date(currentYear, currentMonth, currentDate, 11, 0),
    status: 'scheduled',
    price: 45
  },
  {
    id: 'a3',
    clientName: 'Marcos Silva',
    clientPhone: '(11) 99887-7665',
    professionalId: 'p2',
    serviceId: 's2', // Barba (30 min)
    startTime: new Date(currentYear, currentMonth, currentDate, 9, 30),
    endTime: new Date(currentYear, currentMonth, currentDate, 10, 0),
    status: 'scheduled',
    price: 25
  },
  {
    id: 'a4',
    clientName: 'Fernando Costa',
    clientPhone: '(11) 93344-5566',
    professionalId: 'p3',
    serviceId: 's1', // Corte (30 min)
    startTime: new Date(currentYear, currentMonth, currentDate, 14, 0),
    endTime: new Date(currentYear, currentMonth, currentDate, 14, 30),
    status: 'scheduled',
    price: 40
  },
  {
    id: 'a5',
    clientName: 'Roberto Gomes',
    clientPhone: '(11) 97766-5544',
    professionalId: 'p2',
    serviceId: 's4', // Sobrancelha (15 min)
    startTime: new Date(currentYear, currentMonth, currentDate, 11, 0),
    endTime: new Date(currentYear, currentMonth, currentDate, 11, 15),
    status: 'scheduled',
    price: 15
  },
];