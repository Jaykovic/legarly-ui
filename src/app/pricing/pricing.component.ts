import { Component } from '@angular/core';

@Component({
  selector: 'app-pricing',
  templateUrl: './pricing.component.html',
  styleUrls: ['./pricing.component.css']
})
export class PricingComponent {
  Math = Math; // Make Math available in the template

  faqs = [
    {
      question: 'What forms of payment do you accept?',
      answer: 'We accept all major credit cards, including Visa, Mastercard, American Express, and Discover. We also support payment via PayPal and bank transfers for enterprise customers.'
    },
    {
      question: 'When will my card be charged?',
      answer: 'Your card will be charged on the same date each month, starting from the day you sign up for the service.'
    },
    {
      question: 'Am I charged when I enter my credit card?',
      answer: `No, we don't charge your card when you first enter it. You'll only be charged when you start using our services beyond the free tier limits.`
    },
    {
      question: 'Will taxes be included in my monthly invoice?',
      answer: 'Yes, all applicable taxes will be calculated and included in your monthly invoice based on your location and local tax regulations.'
    },
    {
      question: 'Are there any hidden fees or long-term commitments?',
      answer: `No, Legarly’s pricing is transparent. There are no hidden charges, and you can cancel your subscription at any time without penalties.`
    },
    {
      question: 'What pricing plans does Legarly offer?',
      answer: `Legarly offers multiple pricing tiers to suit different law firm sizes and needs, including flexible monthly and annual subscription options.`
    },
    {
      question: 'Can I upgrade or downgrade my plan anytime?',
      answer: 'Yes, you can switch between plans based on your needs directly from your account dashboard.'
    },
    {
      question: 'How do I remove my card from the account?',
      answer: 'You can remove your card from the account through the Billing section in your account settings. However, you need to ensure you have no active paid resources before removing your payment method.'
    },
    {
      question: 'Can I prepay for my resources?',
      answer: 'Yes, you can prepay for your resources. Contact our sales team for information about prepayment options and any available discounts.'
    },
    {
      question: 'Can I have a refund?',
      answer: 'Refund requests are handled on a case-by-case basis. Please contact our support team with your refund request and they will assist you.'
    }
  ];
} 