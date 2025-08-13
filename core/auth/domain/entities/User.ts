export class User {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly emailConfirmed: boolean = false,
    public readonly createdAt: Date = new Date(),
    public readonly lastSignInAt?: Date
  ) {}

  static create(data: {
    id: string;
    email: string;
    emailConfirmed?: boolean;
    createdAt?: Date;
    lastSignInAt?: Date;
  }): User {
    return new User(
      data.id,
      data.email,
      data.emailConfirmed ?? false,
      data.createdAt ?? new Date(),
      data.lastSignInAt
    );
  }

  isEmailConfirmed(): boolean {
    return this.emailConfirmed;
  }

  isActive(): boolean {
    return this.emailConfirmed;
  }

  getDaysSinceCreation(): number {
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - this.createdAt.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
}