import { Directive, Input, TemplateRef, ViewContainerRef, OnChanges, SimpleChanges, inject } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';

@Directive({
  selector: '[hasRole]',
  standalone: true
})
export class HasRoleDirective implements OnChanges {
  @Input('hasRole') roles: string | string[] | null = null;

  private tpl = inject(TemplateRef<any>);
  private vcr = inject(ViewContainerRef);
  private auth = inject(AuthService);

  ngOnChanges(_: SimpleChanges): void {
    this.updateView();
  }

  private updateView() {
    const required = Array.isArray(this.roles)
      ? this.roles
      : (typeof this.roles === 'string' ? this.roles.split(',').map(s => s.trim()).filter(Boolean) : []);

    if (!required.length) {
      // No roles required => show by default
      this.show();
      return;
    }
    const userRoles = this.auth.getRoles();
    const allowed = required.some(r => userRoles.includes(r));
    if (allowed) this.show(); else this.hide();
  }

  private show() {
    this.vcr.clear();
    this.vcr.createEmbeddedView(this.tpl);
  }

  private hide() {
    this.vcr.clear();
  }
}
