export interface personInter{
  name: string,
  age: number,
  sex: string
}

// type persons = personInter[]     // personInter类型的数组
export type persons = Array<personInter>
