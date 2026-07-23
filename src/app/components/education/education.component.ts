import { Component } from '@angular/core';
import { CommonService } from 'src/app/services/common.service';
@Component({
  selector: 'app-education',
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.css']
})
export class EducationComponent {
   experience = '';

  constructor(private commonService: CommonService) {}

  ngOnInit(): void {

      this.achievements[1].company =
    `${this.commonService.getExperience(new Date('2023-12-21'))} as Frontend Developer (Angular)`;

  }

   education = [
    {
      degree: 'Bachelor of Technology (B.Tech)',
      stream: 'Computer Science Engineering',
      year: '2020',
      percentage: 'CGPA: 7.32'
    }
  ];

  achievements = [
    {
      title: 'Employee of the Month',
      company: 'Devbox Software Pvt. Ltd.'
    },
    {
      title: 'Professional Experience',
      company : ``
    }
  ];
}
