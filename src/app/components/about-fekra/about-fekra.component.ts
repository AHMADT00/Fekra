import { Component, OnInit } from '@angular/core';
import { Section } from 'src/app/interfaces/section';

@Component({
  selector: 'app-about-fekra',
  templateUrl: './about-fekra.component.html',
  styleUrls: ['./about-fekra.component.css'],
})
export class AboutFekraComponent implements OnInit {
  constructor() {}
  sections: Section[] = [
    {
      id: 1,
      name: 'about fekra',
      logo: 'assets/svg/about fekra.svg',
      image: 'assets/images/slide 1.png',
      description:
        'The usual behaviour of the educated youth group, with innovative and creative ideas, is relatively clear in obtaining a university degree then looking for a job suitable for his academic studies, his reluctance to risk opening his own The usual behaviour of the educated youth group, with innovative and creative ideas, is relatively clear in obtaining a university degree then looking for a job suitable for his academic studies, his reluctance to risk opening his own The usual behaviour of the educated youth group, with innovative and creative ideas, is relatively clear in obtaining a university degree then looking for a job suitable for his academic studies, his reluctance to risk opening his own The usual behaviour of the educated youth group, with innovative and creative ideas, is relatively clear in obtaining a university degree then looking for a job suitable for his academic studies, his reluctance to risk opening his own',
    },
    {
      id: 2,
      name: 'fekra message',
      logo: 'assets/svg/fekra essage.svg',
      image: 'assets/images/slide 1.png',
      description:
        'The usual behaviour of the educated youth group, with innovative and creative ideas, is relatively clear in obtaining a university degree then looking for a job suitable for his academic studies, his reluctance to risk opening his own...',
    },
    {
      id: 3,
      name: 'fekra vision',
      logo: 'assets/svg/fekra vision.svg',
      image: 'assets/images/slide 1.png',
      description:
        'The usual behaviour of the educated youth group, with innovative and creative ideas, is relatively clear in obtaining a university degree then looking for a job suitable for his academic studies, his reluctance to risk opening his own...',
    },
    {
      id: 4,
      name: 'fekra goals',
      logo: 'assets/svg/fekra goals.svg',
      image: 'assets/images/slide 1.png',
      description:
        'The usual behaviour of the educated youth group, with innovative and creative ideas, is relatively clear in obtaining a university degree then looking for a job suitable for his academic studies, his reluctance to risk opening his own...',
    },
    {
      id: 5,
      name: 'competition phases',
      logo: 'assets/svg/Competition Phases.svg',
      image: 'assets/images/slide 1.png',
      description:
        'The usual behaviour of the educated youth group, with innovative and creative ideas, is relatively clear in obtaining a university degree then looking for a job suitable for his academic studies, his reluctance to risk opening his own...',
    },
    {
      id: 6,
      name: 'the participating',
      logo: 'assets/svg/The participating.svg',
      image: 'assets/images/slide 1.png',
      description:
        'The usual behaviour of the educated youth group, with innovative and creative ideas, is relatively clear in obtaining a university degree then looking for a job suitable for his academic studies, his reluctance to risk opening his own...',
    },
    {
      id: 7,
      name: 'competition guidelines',
      logo: 'assets/svg/Competition guidelines.svg',
      image: 'assets/images/slide 1.png',
      description:
        'لكن لا بد أن أوضح لك أن كل هذه الأفكار المغلوطة حول استنكار  النشوة وتمجيد الألم نشأت بالفعل، وسأعرض لك التفاصيل لتكتشف حقيقة وأساس تلك السعادة البشرية، فلا أحد يرفض أو يكره أو يتجنب الشعور بالسعادة، ولكن بفضل هؤلاء الأشخاص الذين لا يدركون بأن السعادة لا بد أن نستشعرها بصورة أكثر عقلانية ومنطقية فيعرضهم هذا لمواجهة الظروف الأليمة، وأكرر بأنه لا يوجد من يرغب في الحب ونيل المنال ويتلذذ بالآلام، الألم هو الألم ولكن نتيجة لظروف ما قد تكمن السعاده فيما نتحمله من كد وأسي. و سأعرض مثال حي لهذا، من منا لم يتحمل جهد بدني شاق إلا من أجل الحصول على ميزة أو فائدة؟ ولكن من لديه الحق أن ينتقد شخص ما أراد أن يشعر بالسعادة التي لا تشوبها عواقب أليمة أو آخر أراد أن يتجنب الألم الذي ربما تنجم عنه بعض المتعة علي الجانب الآخر نشجب ونستنكر هؤلاء الرجال المفتونون بنشوة اللحظة الهائمون في رغباتهم فلا يدركون ما يعقبها من الألم والأسي المحتم، واللوم كذلك يشمل هؤلاء الذين أخفقوا في واجباتهم نتيجة لضعف إرادتهم فيتساوي مع هؤلاء الذين يتجنبون وينأون عن تحمل الكدح والألم .',
    },
    {
      id: 8,
      name: 'terms and conditions',
      logo: 'assets/svg/Terms and Conditions.svg',
      image: 'assets/images/slide 1.png',
      description:
        'The usual behaviour of the educated youth group, with innovative and creative ideas, is relatively clear in obtaining a university degree then looking for a job suitable for his academic studies, his reluctance to risk opening his own...',
    },
    {
      id: 9,
      name: 'join the competition',
      logo: 'assets/svg/JOIN the competition.svg',
      image: 'assets/images/slide 1.png',
      description:
        'The usual behaviour of the educated youth group, with innovative and creative ideas, is relatively clear in obtaining a university degree then looking for a job suitable for his academic studies, his reluctance to risk opening his own...',
    },
  ];
  ngOnInit(): void {}
}
