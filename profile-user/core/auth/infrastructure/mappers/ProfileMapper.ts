import { Profile } from '../../domain/entities/Profile';

export class ProfileMapper {
  static toDomain(data: any): Profile {
    return Profile.create({
      id: data.id,
      email: data.email,
      username: data.username,
      fullName: data.full_name,
      avatarUrl: data.avatar_url,
      createdAt: new Date(data.created_at),
      updatedAt: new Date(data.updated_at),
    });
  }

  static toDatabase(profile: Profile): any {
    return {
      id: profile.id,
      email: profile.email,
      username: profile.username,
      full_name: profile.fullName,
      avatar_url: profile.avatarUrl,
      created_at: profile.createdAt.toISOString(),
      updated_at: profile.updatedAt.toISOString(),
    };
  }

  static toUpdateDatabase(updates: Partial<Profile>): any {
    const result: any = {};
    
    if (updates.username !== undefined) {
      result.username = updates.username;
    }
    
    if (updates.fullName !== undefined) {
      result.full_name = updates.fullName;
    }
    
    if (updates.avatarUrl !== undefined) {
      result.avatar_url = updates.avatarUrl;
    }
    
    result.updated_at = new Date().toISOString();
    
    return result;
  }
}