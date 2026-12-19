import { NgIf } from '@angular/common';
import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { octMarkGithub } from '@ng-icons/octicons';
import gsap from 'gsap';

@Component({
  selector: 'app-landing-page',
  imports: [NgIcon, NgIf],
  viewProviders: [provideIcons({ octMarkGithub })],
  templateUrl: './landing-page.component.html',
})
export class LandingPageComponent implements OnInit, OnDestroy, AfterViewInit {
  private ctx!: gsap.Context;
  @ViewChild('heroSectionBtn')
  heroSectionBtn! : ElementRef;

  ngAfterViewInit(): void {
    this.ctx = gsap.context(()=>{
      gsap.from('.gsap-hero-section-action-button', {
        opacity: 0,
        scale: 0.1,
        duration: 3,
        // stagger: 0.2
      })
    }, this.heroSectionBtn.nativeElement)
  }

  bg = 'assets/backgrounds/bg.png';
  github_url: string = 'https://github.com/sailendrachettri';
  resume: string =
    'https://drive.google.com/drive/folders/1Dx2u1fTHMvZvEn1qMGPioPh8yldyMcJ4?usp=sharing';

   fullText =
    'JavaScript, React, .NET, Electron, Tauri, AngularJS, Node.js, & PostgreSQL';

  typedText = '';
  isCompleted = false;

  private index = 0;
  private typingInterval!: number;

  ngOnInit() {
    this.typingInterval = window.setInterval(() => {
      if (this.index < this.fullText.length) {
        this.typedText += this.fullText[this.index];
        this.index++;
      } else {
        this.isCompleted = true; // 👈 hide cursor
        clearInterval(this.typingInterval);
      }
    }, 100);
  }

  ngOnDestroy() {
    clearInterval(this.typingInterval);
    this.ctx?.revert();
  }
}
