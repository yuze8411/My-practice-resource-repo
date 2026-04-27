export interface personInter{
  name: string,
  age: number,
  id: string
}

// type persons = personInter[]     // personInter类型的数组
export type persons = Array<personInter>
