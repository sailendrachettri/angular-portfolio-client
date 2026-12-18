import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { NgFor } from '@angular/common';
import { SmallHeadingWrapperComponent } from 'src/utilities/small-heading-wrapper/small-heading-wrapper.component';
import { LargeHeadingWrapperComponent } from 'src/utilities/large-heading-wrapper/large-heading-wrapper.component';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-teck-stack',
  imports: [NgFor, SmallHeadingWrapperComponent, LargeHeadingWrapperComponent],
  templateUrl: './teck-stack.component.html',
})
export class TeckStackComponent implements AfterViewInit, OnDestroy{
  @ViewChild('techStackSection')
  techStackSection!: ElementRef
  private ctx!: gsap.Context;

  ngAfterViewInit(): void {
    this.ctx = gsap.context(()=>{
      gsap.from('.tech-stack-box', {

        scale: 0, opacity: 0, duration: 0.5, ease: "back.out(1.7)",
         stagger: { each: 0.06, from: "center", grid: [3, 3] },

        scrollTrigger: {
          trigger: this.techStackSection.nativeElement,
          start: "top 50%",
          toggleActions: "play none none reverse",
        }
      })
    }, this.techStackSection.nativeElement)
  }

  ngOnDestroy(): void {
    this.ctx?.revert();
  }
  
  skills = [
    '.NET',
    'C#',
    'SQL Server',
    'JavaScript',
    'ReactJs',
    // 'ElectronJS',
    // 'Tauri',
    'Angular',
    'Express',
    'JWT',
    'NodeJs',
    'Git & Github',
    'HTML & CSS',
    // 'Python',
    // 'MongoDB',
    'Tailwind CSS',
    'GSAP Animations',
    'C & C++',
    'Bootstrap',
    "GSAP",
    'Material UI',
    'Netlify & Renders',
    'DigitalOcean',
    'Logo Design',
    // 'JSON',
    'API integration',
    'Responsive Web Design',
    'Data Structure',
    'Algorithms',
    'NPM',
    'Postman',
    'PostgreSQL',
  ];
}
