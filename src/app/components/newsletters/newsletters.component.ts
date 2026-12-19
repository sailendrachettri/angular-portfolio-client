import { NgIf } from '@angular/common';
import { AfterViewInit, Component, ElementRef, inject, OnDestroy, ViewChild } from '@angular/core';
import {
  Form,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { HotToastService } from '@ngxpert/hot-toast';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import { ADD_NEWSLETTER_SUBSCRIPTION_EMAIL_URL } from 'src/app/api/api_routing_urls'; // deploy backend then only it will work
import { AxiosService } from 'src/app/api/axios.service';
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-newsletters',
  imports: [NgIf, ReactiveFormsModule],
  templateUrl: './newsletters.component.html',
})
export class NewslettersComponent implements OnDestroy, AfterViewInit {
  private ctx!: gsap.Context;

  @ViewChild('subscribeNewsLetterSection')
  subscribeNewsLetterSection!: ElementRef;

  ngAfterViewInit(): void {
    this.ctx  = gsap.context(()=>{
      gsap.from('.gsap-newsletter-subscribe-button', {
        x: 500,
        opacity: 0,
        duration: 0.6,

        scrollTrigger: {
          trigger: this.subscribeNewsLetterSection.nativeElement,
          start: "top 70%",
          toggleActions: "play none none reverse"
        }
      })
    }, this.subscribeNewsLetterSection.nativeElement);
  }

  ngOnDestroy(): void {
    this.ctx?.revert();
  }

  constructor(private axiosService: AxiosService) {}

  email = new FormControl('', [Validators.required, Validators.email]);
  private toastService = inject(HotToastService);

  async newslettersSubscribed() {
    try {
      if (this.email.valid) {
        console.log('Email:', this.email.value);
        
        this.toastService.success('Newsletter subscribed successfully!');

        return;

        // const data: any = { email: this.email.value };
        // const response = await this.axiosService.axiosPrivate.post(
        //   ADD_NEWSLETTER_SUBSCRIPTION_EMAIL_URL,
        //   data
        // );

        // console.log({ response });

        // this.email.reset('');
        // this.toastService.success('Newsletter subscribed successfully!');
      } else {
        console.log('Invalid email');
        this.toastService.error('oops! Please enter a valid email.');
      }
    } catch (error) {
      console.log('Invalid email');
      this.toastService.error('oops! Please try again later');
    }
  }
}
