import { Component } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-skills',
  standalone: false,
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent {

 private raw = [
  { name:'Angular', icon:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#dd0031" stroke-width="1.8"><path d="M12 2 3 6v6c0 5 4 8.5 9 10 5-1.5 9-5 9-10V6l-9-4Z"/><path d="M12 7v10M8 11h8"/></svg>' },
  { name:'TypeScript', icon:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#3178c6" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 13h3v5M13 8h3.5c1 0 1.5.5 1.5 1.5S17.5 11 16.5 11H13"/></svg>' },
  { name:'JavaScript', icon:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f0db4f" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 8v8c0 1.5-1 2-2 1M14 8v6a2 2 0 1 0 4 0"/></svg>' },
  { name:'HTML5', icon:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#e34f26" stroke-width="1.8"><path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3Z"/><path d="M7 7h10l-.4 4H8.6l.3 3.2 3.1 1 3.1-1 .3-3.2"/></svg>' },
  { name:'CSS3', icon:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2965f1" stroke-width="1.8"><path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3Z"/><path d="M16.6 7H7.4l.3 3h8.3l-.4 4-3.6 1-3.6-1-.2-2"/></svg>' },
  { name:'Bootstrap', icon:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#8a4fff" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 8h5a2 2 0 1 1 0 4H8V8Zm0 4h6a2 2 0 1 1 0 4H8v-4Z"/></svg>' },
  { name:'RxJS', icon:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#e6317b" stroke-width="1.8"><path d="M13 3 5 13h6l-1 8 8-10h-6l1-8Z"/></svg>' },
  { name:'REST API', icon:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1e88e5" stroke-width="1.8"><path d="M6 3a3 3 0 0 0-3 3v2a2 2 0 0 1-1 2 2 2 0 0 1 1 2v2a3 3 0 0 0 3 3M18 3a3 3 0 0 1 3 3v2a2 2 0 0 0 1 2 2 2 0 0 0-1 2v2a3 3 0 0 1-3 3"/></svg>' },
  { name:'Git', icon:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f34f29" stroke-width="1.8"><circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="12" r="2.5"/><path d="M6 8.5V15.5M8.2 11 15.8 12"/></svg>' },
  { name:'GitHub', icon:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#9aa3b2" stroke-width="1.8"><path d="M12 3a9 9 0 0 0-2.8 17.5c.4.1.6-.2.6-.4v-1.6c-2.5.5-3-1.1-3-1.1-.4-1-1-1.3-1-1.3-.8-.6.1-.6.1-.6.9.1 1.4.9 1.4.9.8 1.4 2.1 1 2.6.8.1-.6.3-1 .6-1.3-2-.2-4.1-1-4.1-4.4 0-1 .3-1.7.9-2.4-.1-.3-.4-1.2.1-2.4 0 0 .7-.2 2.4.9a8.3 8.3 0 0 1 4.4 0c1.7-1.1 2.4-.9 2.4-.9.5 1.2.2 2.1.1 2.4.6.7.9 1.5.9 2.4 0 3.4-2.1 4.2-4.1 4.4.3.3.6.8.6 1.6v2.4c0 .2.2.5.6.4A9 9 0 0 0 12 3Z"/></svg>' },
  { name:'JSON', icon:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f5a623" stroke-width="1.8"><path d="M6 3a3 3 0 0 0-3 3v2a2 2 0 0 1-1 2 2 2 0 0 1 1 2v2a3 3 0 0 0 3 3M18 3a3 3 0 0 1 3 3v2a2 2 0 0 0 1 2 2 2 0 0 0-1 2v2a3 3 0 0 1-3 3M10 8l1 8M14 8l-1 8"/></svg>' },
  { name:'Responsive Design', icon:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2dd4bf" stroke-width="1.8"><rect x="5" y="2" width="8" height="14" rx="1.5"/><rect x="15" y="7" width="4" height="9" rx="1"/><path d="M8 19h2M16 19h1"/></svg>' }
];
  skills: { name: string; icon: SafeHtml }[];

  constructor(private sanitizer: DomSanitizer) {
    this.skills = this.raw.map(s => ({
      name: s.name,
      icon: this.sanitizer.bypassSecurityTrustHtml(s.icon)
    }));
  }
}