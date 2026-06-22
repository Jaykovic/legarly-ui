import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent implements OnInit {

  Math = Math;

  faqs = [
    {
      question: 'What is Legarly?',
      answer: 'Legarly is a comprehensive legal practice management platform that helps law firms streamline their operations, manage cases efficiently, and improve client relationships through innovative technology solutions.'
    },
    {
      question: 'How secure is Legarly?',
      answer: 'Legarly employs enterprise-grade security measures, including end-to-end encryption, regular security audits, and compliance with international data protection standards to ensure your data remains secure and confidential.'
    },
    {
      question: 'Can I try Legarly before purchasing?',
      answer: `Yes, we offer a free trial period that allows you to explore all features and functionalities of Legarly. You can sign up for a trial through our website without any commitment.`
    },
  ];
  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  historyEvents = [
    {
      year: '2021',
      title: 'Launch of Legarly',
      description: 'First version released, focusing on basic case management.'
    },
    {
      year: '2022',
      title: 'Expansion & Growth',
      description: 'Reached 100+ law firms, launched document management features.'
    },
    {
      year: '2023',
      title: 'Platform Evolution',
      description: 'Advanced features added, serving 200+ firms across Africa.'
    }
  ];

  activeIndex = 0;

  get activeEvent() {
    return this.historyEvents[this.activeIndex];
  }

  setActiveYear(index: number) {
    this.activeIndex = index;
  }

  prev() {
    this.activeIndex = (this.activeIndex - 1 + this.historyEvents.length) % this.historyEvents.length;
  }

  next() {
    this.activeIndex = (this.activeIndex + 1) % this.historyEvents.length;
  }
}
