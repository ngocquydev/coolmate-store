import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { type Profile, Strategy } from 'passport-facebook';

export interface FacebookOAuthUser {
  email?: string;
  username: string;
  fullName: string;
}

@Injectable()
export class FacebookStrategy extends PassportStrategy(Strategy, 'facebook') {
  constructor() {
    super({
      clientID: process.env.FACEBOOK_APP_ID || 'not-configured',
      clientSecret: process.env.FACEBOOK_APP_SECRET || 'not-configured',
      callbackURL:
        process.env.FACEBOOK_CALLBACK_URL ||
        'http://localhost:3000/auth/facebook/callback',
      profileFields: ['id', 'name', 'displayName'],
      enableProof: true,
    });
  }

  validate(
    _accessToken: string,
    _refreshToken: string,
    profile: Profile,
    done: (error: unknown, user?: FacebookOAuthUser | false) => void,
  ): void {
    if (!profile.id) {
      done(
        new UnauthorizedException(
          'Không lấy được thông tin định danh từ tài khoản Facebook',
        ),
        false,
      );
      return;
    }

    const email = profile.emails?.[0]?.value?.trim().toLowerCase() || undefined;
    const combinedName = [profile.name?.givenName, profile.name?.familyName]
      .filter(Boolean)
      .join(' ')
      .trim();

    const user: FacebookOAuthUser = {
      ...(email ? { email } : {}),
      username: `fb_${profile.id}`,
      fullName:
        profile.displayName || combinedName || `Facebook User ${profile.id}`,
    };

    done(null, user);
  }
}
