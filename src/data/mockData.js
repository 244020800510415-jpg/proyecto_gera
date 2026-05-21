// Datos simulados de la aplicación (mock data)
export const MOCK_USER = {
  nombre: 'Brayan Nieto Salazar',
  matricula: '244020800511084',
  gradoGrupo: '4DPGM',
  avatar: 'https://i.pravatar.cc/150?img=12',
  password: '20083',
};

export const MATRICULA_INVALIDA = '054875';
export const PASSWORD_INVALIDA = '123';

export const PELICULAS_PENDIENTES = [
  {
    id: 1,
    titulo: 'Pinocho',
    genero: 'Fantasía',
    duracion: '1h 45 min',
    estado: 'Pendiente',
    imagen: 'https://m.media-amazon.com/images/M/MV5BMjkzY2QyMGEtMDg1MC00ZmQ4LWFhMjktNTJiMjBiNGJkYzRhXkEyXkFqcGdeQXVyMTEyMjM2NDc2._V1_FMjpg_UX1000_.jpg',
  },
  {
    id: 2,
    titulo: 'Soul Surfer',
    genero: 'Drama',
    duracion: '1h 52 min',
    estado: 'Pendiente',
    imagen: 'https://m.media-amazon.com/images/M/MV5BMTgxOTY4Mjc0MF5BMl5BanBnXkFtZTcwNTA4MDQyNA@@._V1_FMjpg_UX1000_.jpg',
  },
];

export const PELICULAS_VISTAS = [
  {
    id: 1,
    titulo: 'Pinocho',
    genero: 'Fantasía',
    duracion: '1h 45 min',
    estado: 'Vista',
    fechaVista: '15/03/2025',
    imagen: 'https://m.media-amazon.com/images/M/MV5BMjkzY2QyMGEtMDg1MC00ZmQ4LWFhMjktNTJiMjBiNGJkYzRhXkEyXkFqcGdeQXVyMTEyMjM2NDc2._V1_FMjpg_UX1000_.jpg',
  },
  {
    id: 2,
    titulo: 'Soul Surfer',
    genero: 'Drama',
    duracion: '1h 52 min',
    estado: 'Vista',
    fechaVista: '27/02/2026',
    imagen: 'https://m.media-amazon.com/images/M/MV5BMTgxOTY4Mjc0MF5BMl5BanBnXkFtZTcwNTA4MDQyNA@@._V1_FMjpg_UX1000_.jpg',
  },
];

export const GENEROS = ['Todos los géneros', 'Fantasía', 'Drama', 'Acción', 'Comedia', 'Terror'];
export const ORDENES = ['Mes actual', 'Más reciente', 'Más antiguo', 'A-Z'];
