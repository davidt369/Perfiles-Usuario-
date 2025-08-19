import { User } from '../../domain/user/entities/User';
import { UserRepository } from '../../domain/user/repositories/UserRepository';

export class InMemoryUserRepository implements UserRepository {
  private users: User[] = [
    {
      id: '1',
      name: 'Alan Turing',
      title: 'Padre de la Ciencia de la Computación',
      description: 'Matemático, lógico, científico de la computación, criptógrafo y filósofo. Considerado uno de los padres de la ciencia de la computación y precursor de la informática moderna.',
      avatar: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Alan_Turing_Aged_16.jpg/220px-Alan_Turing_Aged_16.jpg',
      birthYear: 1912,
      deathYear: 1954,
      nationality: 'Británico',
      fieldOfWork: 'Matemáticas, Ciencias de la Computación, Criptografía',
      majorContributions: [
        'Máquina de Turing',
        'Test de Turing',
        'Criptoanálisis durante la Segunda Guerra Mundial',
        'Fundamentos teóricos de la computación'
      ],
      funFact: 'Ayudó a descifrar la máquina Enigma durante la Segunda Guerra Mundial, acortando significativamente la guerra.'
    },
    {
      id: '2',
      name: 'Ada Lovelace',
      title: 'Primera Programadora de la Historia',
      description: 'Matemática y escritora británica, conocida principalmente por su trabajo sobre la máquina analítica de Charles Babbage. Se la considera la primera programadora de computadoras del mundo.',
      avatar: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Ada_Lovelace_portrait.jpg/220px-Ada_Lovelace_portrait.jpg',
      birthYear: 1815,
      deathYear: 1852,
      nationality: 'Británica',
      fieldOfWork: 'Matemáticas, Programación',
      majorContributions: [
        'Primer algoritmo destinado a ser procesado por una máquina',
        'Notas sobre la máquina analítica',
        'Visión de las capacidades de las computadoras más allá de los cálculos'
      ],
      funFact: 'Fue la primera persona en reconocer que las máquinas tenían aplicaciones más allá del cálculo puro.'
    },
    {
      id: '3',
      name: 'John von Neumann',
      title: 'Arquitecto de la Computadora Moderna',
      description: 'Matemático húngaro-estadounidense que realizó contribuciones fundamentales en matemáticas, física, economía, computación y estadística.',
      avatar: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/JohnvonNeumann-LosAlamos.gif/220px-JohnvonNeumann-LosAlamos.gif',
      birthYear: 1903,
      deathYear: 1957,
      nationality: 'Húngaro-Estadounidense',
      fieldOfWork: 'Matemáticas, Física, Computación',
      majorContributions: [
        'Arquitectura von Neumann',
        'Teoría de juegos',
        'Programas almacenados en memoria',
        'Fundamentos de la computación cuántica'
      ],
      funFact: 'Su arquitectura de computadora (arquitectura von Neumann) sigue siendo la base de casi todas las computadoras modernas.'
    },
    {
      id: '4',
      name: 'Grace Hopper',
      title: 'Inventora del Compilador',
      description: 'Científica de la computación y almirante de la Marina de los Estados Unidos. Pionera en el campo de la programación de computadoras.',
      avatar: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Commodore_Grace_M._Hopper%2C_USN_%28covered%29.jpg/220px-Commodore_Grace_M._Hopper%2C_USN_%28covered%29.jpg',
      birthYear: 1906,
      deathYear: 1992,
      nationality: 'Estadounidense',
      fieldOfWork: 'Ciencias de la Computación, Programación',
      majorContributions: [
        'Primer compilador de computadora',
        'Desarrollo del lenguaje COBOL',
        'Popularización del término "bug" en programación',
        'Programación automática'
      ],
      funFact: 'Acuñó el término "bug" en programación después de encontrar una polilla real atascada en una computadora.'
    },
    {
      id: '5',
      name: 'Tim Berners-Lee',
      title: 'Inventor de la World Wide Web',
      description: 'Científico de la computación británico, conocido por ser el inventor de la World Wide Web. Director del World Wide Web Consortium.',
      avatar: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Sir_Tim_Berners-Lee_%28cropped%29.jpg/220px-Sir_Tim_Berners-Lee_%28cropped%29.jpg',
      birthYear: 1955,
      nationality: 'Británico',
      fieldOfWork: 'Ciencias de la Computación, Web',
      majorContributions: [
        'World Wide Web',
        'HTML (HyperText Markup Language)',
        'HTTP (HyperText Transfer Protocol)',
        'URLs (Uniform Resource Locators)',
        'Primer navegador web'
      ],
      funFact: 'Decidió no patentar su invención de la Web para que fuera libre y accesible para toda la humanidad.'
    },
    {
      id: '6',
      name: 'Linus Torvalds',
      title: 'Creador de Linux',
      description: 'Ingeniero de software finlandés-estadounidense, conocido por crear el kernel de Linux y el sistema de control de versiones Git.',
      avatar: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/LinuxCon_Europe_Linus_Torvalds_03_%28cropped%29.jpg/220px-LinuxCon_Europe_Linus_Torvalds_03_%28cropped%29.jpg',
      birthYear: 1969,
      nationality: 'Finlandés-Estadounidense',
      fieldOfWork: 'Sistemas Operativos, Software Libre',
      majorContributions: [
        'Kernel de Linux',
        'Sistema de control de versiones Git',
        'Desarrollo colaborativo de software',
        'Filosofía del código abierto'
      ],
      funFact: 'Creó Linux como un proyecto personal cuando era estudiante universitario de 21 años.'
    }
  ];

  async getAllUsers(): Promise<User[]> {
    return [...this.users];
  }

  async getUserById(id: string): Promise<User | null> {
    const user = this.users.find(user => user.id === id);
    return user || null;
  }
}
