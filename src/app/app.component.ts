import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { ValidationsComponent } from './components/validations/validations.component';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, ValidationsComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  frm: FormGroup;

  constructor(private formbuilder: FormBuilder) {
    this.frm = formbuilder.group({
      name: [''],
      surname: [''],
      email: [''],
      address: formbuilder.group({
        country: [''],
        city: [''],
      }),
    });
  }

  onSubmit(data) {
    console.log(data);
  }

  /*
  Changing Status
  -Form yapılanmasının state'ini programatik olarak değiştirmemizi sağlayan fonksiyonlar bütünü

  markAsTouched():Forma ya da form elemanına dokunulma durumu

  markAsAllTouched():Kontrol ve o kontrol altındak tüm kontrolleri etkiler

  markAsUntouched():Form'un touched özelliği false olarak ayarlanır

  markasDirty():Form'un dirty değerini değiştirir

  markasPristine():Pristine değerini true yapar.Bu şekilde sanki ilgili forma hiç dokunulmamış gibi olur

  resetForm(){
  this.frm.reset()
  this.frm.markAsPristine()

  disable():Form'un veya form elemanının devre dışı kalması
  enable():Form'un veya form elemanının aktifleştirilmesi
  }
  */
  markastouched() {
    // this.frm.markAsTouched();
    //Eğer kullanıcı arayüzünden tıklama olduysa inputa onlyself bir etkisi olmaz.
    this.frm.get('name').markAsTouched({ onlySelf: true });
  }

  markasalltouched() {
    this.frm.get('address').markAllAsTouched();
  }

  markasuntouched() {
    this.frm.markAsUntouched();
  }
  markaspristine() {
    this.frm.markAsPristine();
  }
  disable() {
    this.frm.disable();
  }
  enable() {
    this.frm.enable();
  }
}
