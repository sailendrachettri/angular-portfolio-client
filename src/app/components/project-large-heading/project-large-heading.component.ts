import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
} from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-project-large-heading',
  imports: [],
  templateUrl: './project-large-heading.component.html',
  styleUrl: './project-large-heading.component.css',
})
export class ProjectLargeHeadingComponent implements OnDestroy, AfterViewInit {
  private ctx!: gsap.Context;
  @ViewChild('projectLargeHeadingSection')
  projectLargeHeadingSection!: ElementRef;

  projectCollectionBgImg: string =
    '/assets/backgrounds/project-collection-bg.png';

  ngAfterViewInit(): void {
    this.ctx = gsap.context(() => {
      const width = window.innerWidth;

      const scale = gsap.utils.clamp(0.168, 0.45, 130 / width);

      const x = width * 0.14;
      const y = width * 0.265;

      gsap.to('.gsap-cover-image', {
        scale,
        x,
        y,

        scrollTrigger: {
          trigger: this.projectLargeHeadingSection.nativeElement,
          start: 'top -10%',
          end: '+=450',
          scrub: true,
          // markers: true,
        },
      });
    }, this.projectLargeHeadingSection.nativeElement);
  }

  ngOnDestroy(): void {
    this.ctx?.revert();
  }
}
