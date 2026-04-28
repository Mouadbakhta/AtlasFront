import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'myfilter',
})
export class MyfilterPipe implements PipeTransform {
  transform(students: {id: number;
  Name: string,
  gender: string,
  email: string,
  resultat: string,
}[], filterArg:number):any{return students.filter(item=>item.Name.length>=filterArg);
  }
}
