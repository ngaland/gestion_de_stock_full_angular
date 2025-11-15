import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AuthService } from './auth.service';

function b64url(obj: any): string {
  const json = JSON.stringify(obj);
  const b64 = (typeof btoa !== 'undefined' ? btoa(json) : Buffer.from(json, 'utf-8').toString('base64'))
    .replace(/=+$/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
  return b64;
}

function makeToken(payload: any): string {
  const header = { alg: 'HS256', typ: 'JWT' };
  return `${b64url(header)}.${b64url(payload)}.signature`;
}

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, RouterTestingModule]
    });
    service = TestBed.inject(AuthService);
    try { localStorage.removeItem('access_token'); } catch {}
  });

  afterEach(() => { try { localStorage.removeItem('access_token'); } catch {} });

  it('should parse entreprise id from string claim', () => {
    const token = makeToken({ sub: 'user@example.com', idEntreprise: '42' });
    try { localStorage.setItem('access_token', token); } catch {}
    expect(service.getEntrepriseId()).toBe(42);
  });

  it('should parse entreprise id from numeric claim', () => {
    const token = makeToken({ sub: 'user@example.com', idEntreprise: 7 });
    try { localStorage.setItem('access_token', token); } catch {}
    expect(service.getEntrepriseId()).toBe(7);
  });

  it('should return [] roles when none present', () => {
    const token = makeToken({ sub: 'user@example.com' });
    try { localStorage.setItem('access_token', token); } catch {}
    expect(service.getRoles()).toEqual([]);
  });

  it('should parse roles from array', () => {
    const token = makeToken({ sub: 'user@example.com', roles: ['ADMIN', 'USER'] });
    try { localStorage.setItem('access_token', token); } catch {}
    expect(service.getRoles()).toEqual(['ADMIN', 'USER']);
  });

  it('should parse roles from comma-separated string', () => {
    const token = makeToken({ sub: 'user@example.com', roles: 'ADMIN,USER' });
    try { localStorage.setItem('access_token', token); } catch {}
    expect(service.getRoles()).toEqual(['ADMIN', 'USER']);
  });
});
