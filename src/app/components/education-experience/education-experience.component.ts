import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExperienceDurationPipe } from 'src/utilities/date-time/experience-duration.pipe';
import { LargeHeadingWrapperComponent } from 'src/utilities/large-heading-wrapper/large-heading-wrapper.component';
import { SmallHeadingWrapperComponent } from 'src/utilities/small-heading-wrapper/small-heading-wrapper.component';
gsap.registerPlugin(ScrollTrigger)

@Component({
  selector: 'app-education-experience',
  standalone: true,
  imports: [SmallHeadingWrapperComponent, LargeHeadingWrapperComponent, ExperienceDurationPipe],
  templateUrl: './education-experience.component.html',
})
export class EducationExperienceComponent implements AfterViewInit, OnDestroy {
  private ctx!: gsap.Context;

  @ViewChild('eduExpSection')
  eduExpSection!: ElementRef;

  ngAfterViewInit(): void {
    this.ctx = gsap.context(()=>{
      gsap.from('.gsap-edu-exp-card-left', {
        x: -50,
        duration: 0.8,
        opacity: 0,

        scrollTrigger: {
          trigger: ".gsap-edu-exp-container",
          start: "top -15%",
          toggleActions: "play none none reverse",
          markers: true
        }
      })
      gsap.from('.gsap-edu-exp-card-right', {
        x: 50,
        duration: 0.8,
        opacity: 0,

        scrollTrigger: {
          trigger: ".gsap-edu-exp-container",
          start: "top -15%",
          toggleActions: "play none none reverse",
          markers: true
        }
      })

    }, this.eduExpSection.nativeElement)
  }

  ngOnDestroy(): void {
    this.ctx?.revert();
  }
}
