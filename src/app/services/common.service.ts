import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CommonService {

  constructor() { }

  getExperience(joinDate: Date): string {

    const today = new Date();

    let years = today.getFullYear() - joinDate.getFullYear();
    let months = today.getMonth() - joinDate.getMonth();
    const days = today.getDate() - joinDate.getDate();

    // Round month if there are extra days
    if (days > 0) {
      months++;
    }

    if (months >= 12) {
      years++;
      months -= 12;
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    if (years > 0 && months === 0) {
      return `${years} Year${years > 1 ? 's' : ''}`;
    }

    if (years > 0) {
      return `${years} Year${years > 1 ? 's' : ''} ${months} Month${months > 1 ? 's' : ''}`;
    }

    return `${months} Month${months > 1 ? 's' : ''}`;
  }

}