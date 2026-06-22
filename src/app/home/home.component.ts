import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  Math = Math;

  faqs = [
    {
      question: 'What is Legarly and how does it work?',
      answer: 'Legarly is an intelligent legal case and document management solution that helps law firms streamline their workflow. It organizes case files, automates repetitive legal tasks, and ensures easy collaboration among legal teams.'
    },
    {
      question: 'Who can use Legarly’s services?',
      answer: 'Legarly is designed for legal professionals, including solo practitioners, law firms, in-house counsel teams, and legal departments looking to improve their efficiency and organization.'
    },
    {
      question: 'Is Legarly suitable for law firms of all sizes?',
      answer: 'Yes. Whether you\'re a solo attorney or part of a large firm, Legarly offers scalable solutions to match your needs, with features that support both small and large teams.'
    },
    {
      question: 'What kind of tasks can Legarly automate?',
      answer: 'Legarly automates document generation, deadline tracking, client communication, case updates, and file organization, allowing lawyers to focus more on strategy and client advocacy.'
    },
    {
      question: 'How secure is the data stored on Legarly?',
      answer: 'Legarly uses enterprise-grade security protocols, including encryption, access controls, and regular backups to ensure your legal data remains secure and confidential.'
    },
    {
      question: 'Can I access Legarly from mobile devices?',
      answer: 'Yes. Legarly is cloud-based and responsive across devices, allowing you to manage your legal work anytime, anywhere — from your desktop, tablet, or smartphone.'
    },
    {
      question: 'Do I need technical skills to use Legarly?',
      answer: 'No technical expertise is required. Legarly features an intuitive interface that’s easy to use, with helpful guides and support to assist you every step of the way.'
    },
    {
      question: 'What support options are available to users?',
      answer: 'Legarly offers customer support via email and chat, as well as an extensive help center with tutorials, FAQs, and product documentation to help you get the most out of the platform.'
    },
    {
      question: 'Is there a free trial or demo available?',
      answer: 'Yes, Legarly provides a free demo to let you explore key features and see how it can improve your legal workflow before committing.'
    },
    {
      question: 'How do I get started with Legarly?',
      answer: 'Getting started is easy. Visit our website, sign up for an account, and schedule a demo or start using the platform right away.'
    }
  ];
  
  constructor() { }
  ngOnInit(): void {}
}
