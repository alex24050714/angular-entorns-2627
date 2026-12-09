import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-nou-producte',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './nou-producte.html',
  styleUrl: './nou-producte.css',
})
export class NouProducte {
  categories = ['Informàtica', 'Perifèrics', 'Pantalles', 'Àudio'];

  //FormControl - FormGroup
  form = new FormGroup ({
    nom: new FormControl (''),
    preu: new FormControl (0),
    estoc: new FormControl (0),
    categoria: new FormControl('Informàtica'),
    imatgeUrl: new FormControl(''),
    descripcio: new FormControl(''),
  });


}
