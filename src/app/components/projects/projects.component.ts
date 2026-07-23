import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {

 projects = [

    {
      title: 'Store Scheduling System',

      image: 'assets/projects/StoreSchedule.png',

      description:
        'Developed an enterprise workforce scheduling application for managing employee shifts, store assignments, attendance, and role-based access.',

      technologies: [
        'Angular',
        'TypeScript',
        'Bootstrap',
        'REST API',
        'RxJS'
      ],

      github: '#',

      demo: 'https://cswebapps.com/storescheduling/login?returnUrl=%2F'
    },

    {
      title: 'Devbox Software Website',

      image: 'assets/projects/Devbox.png',

      description:
        'Designed and developed the official company website with a responsive UI, modern layouts, dynamic pages, and contact forms.',

      technologies: [
        'Angular',
        'HTML',
        'CSS',
        'Bootstrap',
        'TypeScript'
      ],

      //github: '#',

      demo: 'https://devboxsoftware.com/'
    },

    {
      title: 'MKM Hospitality Website',

      image: 'assets/projects/mkm.png',

      description:
        'Built a multilingual hospitality platform supporting English and Arabic with responsive layouts, booking pages, and reusable Angular components.',

      technologies: [
        'Angular',
        'TypeScript',
        'Bootstrap',
        'REST API',
        'i18n'
      ],

      github: '#',

      demo: 'https://mkmhospitality.sa/'
    }

  ];

}
