import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ArticlesListComponent } from './articles-list.component';
import { ArticleService } from '../../core/services/article.service';
import { CategoryService } from '../../core/services/category.service';
import { AuthService } from '../../core/services/auth.service';

class ArticleServiceStub {
  findAll = jasmine.createSpy().and.returnValue(of([]));
  findByCode = jasmine.createSpy().and.returnValue(of(null));
  findAllByCategory = jasmine.createSpy().and.returnValue(of([]));
  save = jasmine.createSpy().and.returnValue(of({}));
  delete = jasmine.createSpy().and.returnValue(of(void 0));
  historiqueVentes = jasmine.createSpy().and.returnValue(of([]));
  historiqueCommandeClient = jasmine.createSpy().and.returnValue(of([]));
  historiqueCommandeFournisseur = jasmine.createSpy().and.returnValue(of([]));
}

class CategoryServiceStub {
  findAll = jasmine.createSpy().and.returnValue(of([]));
}

class AuthServiceStub {
  getEntrepriseId() { return 1; }
  getRoles() { return ['ADMIN']; }
}

describe('ArticlesListComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArticlesListComponent],
      providers: [
        { provide: ArticleService, useClass: ArticleServiceStub },
        { provide: CategoryService, useClass: CategoryServiceStub },
        { provide: AuthService, useClass: AuthServiceStub },
      ]
    }).compileComponents();
  });

  it('should compute TTC from HT and TVA', () => {
    const fixture = TestBed.createComponent(ArticlesListComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.form.get('prixUnitaireHt')?.setValue(100);
    component.form.get('tauxTva')?.setValue(20);

    // valueChanges triggers computeTtc, TTC should be 120.00
    expect(component.form.get('prixUnitaireTtc')?.value).toBe(120);
  });
});
