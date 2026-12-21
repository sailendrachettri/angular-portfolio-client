import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-project-large-heading',
  imports: [],
  templateUrl: './project-large-heading.component.html',
  styleUrl: './project-large-heading.component.css'
})
export class ProjectLargeHeadingComponent implements OnDestroy, AfterViewInit{
  private ctx! : gsap.Context;
  @ViewChild('projectLargeHeadingSection')
  projectLargeHeadingSection! : ElementRef;

  ngAfterViewInit(): void {
    this.ctx = gsap.context(()=>{
      gsap.to('.gsap-cover-image', {
        scale: 0.2,

        scrollTrigger: {
          trigger: this.projectLargeHeadingSection.nativeElement,
          start: "top 15%",
          scrub: true,
          markers : true,
        }
      })
    }, this.projectLargeHeadingSection.nativeElement)
  }

  ngOnDestroy(): void {
    this.ctx?.revert();
  }
}
