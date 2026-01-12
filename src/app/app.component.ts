import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css']
})
export class AppComponent {
    title = 'portfolio-angular';

    menuOpen = false;
    isDarkMode = false;
    currentLang: 'pt' | 'en' = 'pt';

    translations = {
        pt: {
            nav: { home: 'Início', about: 'Sobre', projects: 'Projetos', contact: 'Contato' },
            hero: {
                title: 'Backend Robusto.<br>Soluções Escaláveis.',
                subtitle: 'Desenvolvedor Backend focado em construir APIs seguras e eficientes com Java, Spring Boot e Cloud Computing.',
                cta: 'Ver Projetos'
            },
            about: {
                badge: 'SOBRE',
                title: 'Sobre',
                highlight: 'Mim',
                p1: 'Sou um desenvolvedor backend com sólida base em Java e ecossistema Spring. Minha paixão é criar a "espinha dorsal" das aplicações, garantindo que os dados fluam com segurança e performance.',
                p2: 'Tenho experiência prática na construção de APIs documentadas com Swagger, integração de serviços na AWS e automação de processos com Python. Busco sempre código limpo e arquiteturas desacopladas.',
                techStack: 'Tech Stack'
            },
            projects: {
                badge: 'PORTFOLIO',
                title: 'Projetos',
                highlight: 'Selecionados',
                list: [
                    {
                        title: 'API RESTful de Pagamentos',
                        description: 'Sistema robusto de processamento de pagamentos construído com Java e Spring Boot, documentado com Swagger.',
                        tags: ['Java', 'Spring Boot', 'Swagger', 'PostgreSQL'],
                        image: 'https://via.placeholder.com/600x400/7c3aed/ffffff?text=API+Pagamentos',
                        githubUrl: 'https://github.com/Selliny/ExerciciosJava'
                    },
                    {
                        title: 'Infraestrutura Cloud AWS',
                        description: 'Arquitetura de microsserviços implantada na AWS utilizando EC2, S3 e RDS para alta disponibilidade.',
                        tags: ['AWS', 'Docker', 'CI/CD', 'Terraform'],
                        image: 'https://via.placeholder.com/600x400/7c3aed/ffffff?text=AWS+Cloud',
                        githubUrl: 'https://github.com/Selliny'
                    },
                    {
                        title: 'Automação de Dados com Python',
                        description: 'Scripts de ETL para processamento de grandes volumes de dados e integração entre sistemas legados.',
                        tags: ['Python', 'Pandas', 'ETL', 'SQL'],
                        image: 'https://via.placeholder.com/600x400/7c3aed/ffffff?text=Python+Automation',
                        githubUrl: 'https://github.com/Selliny'
                    }
                ]
            },
            contact: {
                badge: 'CONTATO',
                title: 'Vamos trabalhar',
                highlight: 'juntos?',
                text: 'Estou sempre aberto a discutir novos projetos, ideias criativas ou oportunidades para fazer parte de suas visões.',
                location: 'Brasil • Remoto',
                emailTitle: 'Email',
                emailText: 'A forma mais rápida de falar comigo',
                or: 'ou',
                button: 'Enviar mensagem'
            },
            footer: '© 2024 Portfolio. Desenvolvido com Angular.'
        },
        en: {
            nav: { home: 'Home', about: 'About', projects: 'Projects', contact: 'Contact' },
            hero: {
                title: 'Robust Backend.<br>Scalable Solutions.',
                subtitle: 'Backend Developer focused on building secure and efficient APIs with Java, Spring Boot, and Cloud Computing.',
                cta: 'View Projects'
            },
            about: {
                badge: 'ABOUT',
                title: 'About',
                highlight: 'Me',
                p1: 'I am a backend developer with a solid foundation in Java and the Spring ecosystem. My passion is creating the "backbone" of applications, ensuring data flows securely and efficiently.',
                p2: 'I have practical experience building documented APIs with Swagger, integrating services on AWS, and automating processes with Python. I always strive for clean code and decoupled architectures.',
                techStack: 'Tech Stack'
            },
            projects: {
                badge: 'PORTFOLIO',
                title: 'Selected',
                highlight: 'Projects',
                list: [
                    {
                        title: 'RESTful Payment API',
                        description: 'Robust payment processing system built with Java and Spring Boot, documented with Swagger.',
                        tags: ['Java', 'Spring Boot', 'Swagger', 'PostgreSQL'],
                        image: 'https://via.placeholder.com/600x400/7c3aed/ffffff?text=Payment+API',
                        githubUrl: 'https://github.com/Selliny/ExerciciosJava'
                    },
                    {
                        title: 'AWS Cloud Infrastructure',
                        description: 'Microservices architecture deployed on AWS using EC2, S3, and RDS for high availability.',
                        tags: ['AWS', 'Docker', 'CI/CD', 'Terraform'],
                        image: 'https://via.placeholder.com/600x400/7c3aed/ffffff?text=AWS+Cloud',
                        githubUrl: 'https://github.com/Selliny'
                    },
                    {
                        title: 'Data Automation with Python',
                        description: 'ETL scripts for processing large volumes of data and integrating legacy systems.',
                        tags: ['Python', 'Pandas', 'ETL', 'SQL'],
                        image: 'https://via.placeholder.com/600x400/7c3aed/ffffff?text=Python+Automation',
                        githubUrl: 'https://github.com/Selliny'
                    }
                ]
            },
            contact: {
                badge: 'CONTACT',
                title: 'Let\'s work',
                highlight: 'together?',
                text: 'I am always open to discussing new projects, creative ideas, or opportunities to be part of your visions.',
                location: 'Brazil • Remote',
                emailTitle: 'Email',
                emailText: 'The fastest way to reach me',
                or: 'or',
                button: 'Send message'
            },
            footer: '© 2024 Portfolio. Developed with Angular.'
        }
    };

    get t() {
        return this.translations[this.currentLang];
    }

    constructor() {
        // Check system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
        this.isDarkMode = prefersDark.matches;
        this.updateTheme();

        // Listen to system changes
        prefersDark.addEventListener('change', (e) => {
            this.isDarkMode = e.matches;
            this.updateTheme();
        });
    }

    toggleTheme() {
        this.isDarkMode = !this.isDarkMode;
        this.updateTheme();
    }

    toggleLanguage() {
        this.currentLang = this.currentLang === 'pt' ? 'en' : 'pt';
    }

    updateTheme() {
        document.documentElement.setAttribute('data-theme', this.isDarkMode ? 'dark' : 'light');
    }

    toggleMenu() {
        this.menuOpen = !this.menuOpen;
    }

    scrollTo(sectionId: string) {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            this.menuOpen = false;
        }
    }

    skills = [
        'Java 17+', 'Spring Boot', 'AWS (EC2, S3)', 'Python',
        'Swagger/OpenAPI', 'SQL (Postgres/MySQL)', 'Docker', 'Git'
    ];
}
