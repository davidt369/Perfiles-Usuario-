export class Profile {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly username: string,
    public readonly fullName: string,
    public readonly avatarUrl?: string,
    public readonly createdAt: Date = new Date(),
    public readonly updatedAt: Date = new Date()
  ) {}

  static create(data: {
    id: string;
    email: string;
    username: string;
    fullName: string;
    avatarUrl?: string;
    createdAt?: Date;
    updatedAt?: Date;
  }): Profile {
    return new Profile(
      data.id,
      data.email,
      data.username,
      data.fullName,
      data.avatarUrl,
      data.createdAt,
      data.updatedAt
    );
  }

  updateProfile(updates: {
    username?: string;
    fullName?: string;
    avatarUrl?: string;
  }): Profile {
    return new Profile(
      this.id,
      this.email,
      updates.username ?? this.username,
      updates.fullName ?? this.fullName,
      updates.avatarUrl ?? this.avatarUrl,
      this.createdAt,
      new Date()
    );
  }

  getInitials(): string {
    return this.fullName
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }
}