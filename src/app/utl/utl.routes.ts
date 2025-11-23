import { Routes } from '@angular/router';
 
export default [
 
  {
    path:'agregar',
    loadComponent: () => import('./agregar/agregar.component')
  },
  {
    path:'editar/:matricula',
    loadComponent: () => import('./editar/editar.component')
  },
  {
    path:'alumnos',
    loadComponent: () => import('./alumnos/alumnos.component').then(c => c.AlumnosComponent   )
  },
  {
    path:'eliminar/:matricula',
    loadComponent: () => import('./eliminar/eliminar.component').then(c => c.default)
  },
 
 
 
] as Routes;