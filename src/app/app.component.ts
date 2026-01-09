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

    projects = [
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
    ];

    skills = [
        'Java 17+', 'Spring Boot', 'AWS (EC2, S3)', 'Python',
        'Swagger/OpenAPI', 'SQL (Postgres/MySQL)', 'Docker', 'Git'
    ];
}
