import React from 'react';
import Card from './Card';
import Button from './Button';

const Features: React.FC = () => {
  const processSteps = [
    {
      icon: 'bi-file-earmark-text',
      title: 'Apply for a DVLA Provisional License',
      description: 'Start your journey by applying for your provisional driving license online or by post. You must be at least 17 years old.',
      step: '01',
      buttonText: 'Apply via DVLA',
      animationDelay: '0s'
    },
    {
      icon: 'bi-book',
      title: 'Start your theory lessons',
      description: 'Begin studying the Highway Code and theory test materials. Use our recommended apps and resources to prepare effectively.',
      step: '02',
      buttonText: 'Book Theory Courses',
      animationDelay: '0.2s'
    },
    {
      icon: 'bi-clipboard-check',
      title: 'Prepare and pass your theory test',
      description: 'Book and pass your theory test, including the multiple-choice questions and hazard perception test at a DVSA test center.',
      step: '03',
      buttonText: 'Book Theory Test',
      animationDelay: '0.4s'
    },
    {
      icon: 'bi-calendar-plus',
      title: 'Book for your practical test',
      description: 'Once you pass your theory test, book your practical driving test. You can book up to 24 weeks in advance.',
      step: '04',
      buttonText: 'Book Practical Test',
      animationDelay: '0.6s'
    },
    {
      icon: 'bi-car-front',
      title: 'Start your practical classes',
      description: 'Begin your practical driving lessons with a qualified instructor. Most learners need 40-50 hours of professional tuition.',
      step: '05',
      buttonText: 'Book Lessons',
      animationDelay: '0.8s'
    },
    {
      icon: 'bi-trophy',
      title: 'Prepare and pass your practical test',
      description: 'Take your practical driving test with confidence. Our instructors will ensure you are fully prepared for success.',
      step: '06',
      buttonText: 'Contact Us',
      animationDelay: '1s'
    }
  ];

  return (
    <section id="features" className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-900 mb-6">
            UK Driver's License Process Simplified
          </h2>
          <p className="text-lg sm:text-xl text-secondary-600 max-w-3xl mx-auto">
            Follow our step-by-step guide to getting your UK driving license. We'll support you through every stage of your journey.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {processSteps.map((step, index) => (
            <Card 
              key={index} 
              hover 
              className={`text-center relative animate-fade-in-up`}
              style={{ animationDelay: step.animationDelay }}
            >
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-accent-500 text-white rounded-full flex items-center justify-center text-sm font-bold animate-bounce-gentle">
                {step.step}
              </div>
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-icon-pulse">
                <i className={`${step.icon} text-primary-500 text-2xl`}></i>
              </div>
              <h3 className="text-xl font-semibold text-primary-900 mb-4">{step.title}</h3>
              <p className="text-secondary-600 leading-relaxed mb-6">{step.description}</p>
              <Button size="sm" className="w-full">
                {step.buttonText}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
