import { Component } from '@angular/core';
import { CommonService } from 'src/app/services/common.service';
@Component({
  selector: 'app-about',
  standalone: false,
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
 experience = '';

  constructor(private commonService: CommonService) {}

  ngOnInit(): void {

    this.experience = this.commonService.getExperience(
      new Date('2023-12-21')
    );

  }
}
