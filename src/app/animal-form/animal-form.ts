import { Component } from '@angular/core';
import { NgForm, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { animal } from '../models/animal';

@Component({
  selector: 'app-animal-form',
  imports: [ FormsModule, ReactiveFormsModule, CommonModule ],
  templateUrl: './animal-form.html',
  styleUrl: './animal-form.css',
})
export class AnimalForm {
  // VARIABLES
  form:animal = {
    id:0,
    name:'',
    lifespan:0,
    email:''
  }

  // METHODS
  // Method to submit form
  onSubmit(animalForm:NgForm):void {
    console.log('Animal entered: ', animalForm.value);
  }
  // Method to reset the form
  onReset(animalForm:NgForm):void {
    animalForm.reset();
  }
}
