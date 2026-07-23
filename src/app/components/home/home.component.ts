import { Component } from '@angular/core';
import { CommonService } from 'src/app/services/common.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
 experience = '';

  constructor(private commonService: CommonService) {}

  ngOnInit(): void {

    this.experience = this.commonService.getExperience(
      new Date('2023-12-21')
    );

  }
}
